import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

// Uses an installed Chromium browser and Node's native WebSocket; no test package.
const url = process.env.UI_URL ?? "http://127.0.0.1:3000";
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(new URL(url).hostname));
const candidates = [
  process.env.BROWSER_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/chromium",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const executable = candidates.find((candidate) => existsSync(candidate));
assert.ok(executable, "Chrome/Edge bulunamadı. BROWSER_PATH ile mevcut tarayıcıyı belirtin.");
const response = await fetch(url);
assert.equal(response.status, 200, "Önizleme sunucusu 200 yanıt vermeli.");

const cache = path.resolve(".cache");
await mkdir(cache, { recursive: true });
const profile = await mkdtemp(path.join(cache, "chrome-phase1-"));
const browser = spawn(executable, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank",
], { windowsHide: true, stdio: "ignore" });
let browserError;
browser.on("error", (error) => { browserError = error; });
let client;

class CdpClient {
  id = 0;
  pending = new Map();
  exceptions = [];
  requests = [];

  constructor(socket) {
    this.socket = socket;
    socket.addEventListener("message", ({ data }) => {
      const message = JSON.parse(data);
      if (message.id) {
        const request = this.pending.get(message.id);
        if (!request) return;
        clearTimeout(request.timer);
        this.pending.delete(message.id);
        if (message.error) request.reject(new Error(JSON.stringify(message.error)));
        else request.resolve(message.result);
      } else if (message.method === "Runtime.exceptionThrown") {
        this.exceptions.push(message.params.exceptionDetails.text);
      } else if (message.method === "Network.requestWillBeSent") {
        this.requests.push(message.params.request.url);
      }
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP zaman aşımı: ${method}`));
      }, 20_000);
      this.pending.set(id, { resolve, reject, timer });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const result = await this.send("Runtime.evaluate", {
      expression, awaitPromise: true, returnByValue: true,
    });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  }
}

async function waitFor(check, label) {
  for (let attempt = 0; attempt < 120; attempt++) {
    if (await check()) return;
    await delay(100);
  }
  throw new Error(`Zaman aşımı: ${label}`);
}

async function key(name, code) {
  await client.send("Input.dispatchKeyEvent", {
    type: "keyDown", key: name, code: name, windowsVirtualKeyCode: code,
    ...(name === "Enter" ? { text: "\r", unmodifiedText: "\r" } : {}),
  });
  await client.send("Input.dispatchKeyEvent", { type: "keyUp", key: name, code: name, windowsVirtualKeyCode: code });
}

try {
  let port;
  await waitFor(async () => {
    if (browserError) throw browserError;
    try {
      port = Number((await readFile(path.join(profile, "DevToolsActivePort"), "utf8")).split("\n")[0]);
      return Number.isInteger(port) && port > 0;
    } catch { return false; }
  }, "Chromium başlatma");
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const target = targets.find((item) => item.type === "page");
  assert.ok(target);
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  client = new CdpClient(socket);
  for (const domain of ["Page", "Runtime", "Network", "DOM", "CSS"]) {
    await client.send(`${domain}.enable`);
  }
  const version = await client.send("Browser.getVersion");
  await client.send("Page.navigate", { url });
  await waitFor(() => client.evaluate("document.readyState === 'complete' && !!document.getElementById('preview-action')"), "önizleme yükleme");
  await client.evaluate("document.fonts.ready.then(() => true)");

  const viewports = [];
  for (const width of [320, 375, 768, 1024, 1440]) {
    await client.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
    await client.evaluate("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))");
    const layout = await client.evaluate(`(() => ({
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      buttonTargets: [...document.querySelectorAll('button.ui-button')].every(button => {
        const rect = button.getBoundingClientRect(); return rect.width >= 44 && rect.height >= 44;
      }),
      horizontalOverflow: [...document.querySelectorAll('main input, main textarea, main button')].some(element => element.getBoundingClientRect().right > innerWidth + 1)
    }))()`);
    assert.ok(layout.scrollWidth <= layout.width, `${width}px yatay sayfa taşması`);
    assert.ok(layout.buttonTargets, `${width}px dokunma hedefi`);
    assert.equal(layout.horizontalOverflow, false, `${width}px kontrol taşması`);
    viewports.push(layout);
    if (width === 320 || width === 1440) {
      const metrics = await client.send("Page.getLayoutMetrics");
      const image = await client.send("Page.captureScreenshot", {
        format: "png", captureBeyondViewport: true,
        clip: { x: 0, y: 0, width, height: Math.ceil(metrics.cssContentSize.height), scale: 1 },
      });
      await writeFile(path.join(cache, `ui-${width}.png`), Buffer.from(image.data, "base64"));
    }
  }

  const semantics = await client.evaluate(`(() => {
    const field = document.getElementById('preview-error');
    const ids = field.getAttribute('aria-describedby').split(/\\s+/);
    return {
      lang: document.documentElement.lang,
      labels: [...document.querySelectorAll('input, textarea')].every(element => element.labels.length > 0),
      errorLinked: field.getAttribute('aria-invalid') === 'true' && ids.includes('preview-error-error') && ids.includes('preview-error-hint') && ids.every(id => !!document.getElementById(id)),
      loadingDisabled: document.querySelector('button[aria-busy="true"]').disabled,
      turkishCharacters: [...'ÇçĞğİıÖöŞşÜü'].every(character => document.body.textContent.includes(character)),
      noContactForm: document.querySelectorAll('form').length === 0,
      noPhaseTwoLayout: document.querySelectorAll('header, footer').length === 0,
      previewNoindex: document.querySelector('meta[name="robots"]').content.includes('noindex')
    };
  })()`);
  assert.equal(semantics.lang, "tr");
  for (const [name, value] of Object.entries(semantics)) {
    if (name !== "lang") assert.equal(value, true, name);
  }
  const doc = await client.send("DOM.getDocument");
  const fontNode = await client.send("DOM.querySelector", { nodeId: doc.root.nodeId, selector: "#turkish-sample" });
  const fonts = await client.send("CSS.getPlatformFontsForNode", { nodeId: fontNode.nodeId });
  assert.ok(fonts.fonts.some((font) => font.isCustomFont && /Inter/i.test(font.familyName)), "Türkçe örneği yerel Inter ile işlenmeli.");

  await client.send("Page.bringToFront");
  await client.evaluate("document.activeElement.blur(); window.scrollTo(0,0)");
  await key("Tab", 9);
  assert.equal(await client.evaluate("document.activeElement.classList.contains('skip-link')"), true, "İlk Tab ana içeriğe geç bağlantısına gitmeli.");
  assert.ok(await client.evaluate("document.activeElement.getBoundingClientRect().top >= 0"));
  await key("Enter", 13);
  assert.equal(await client.evaluate("document.activeElement.id"), "main-content");
  await key("Tab", 9);
  assert.equal(await client.evaluate("document.activeElement.id"), "preview-action");
  const focus = await client.evaluate(`(() => { const style = getComputedStyle(document.activeElement); return {
    visible: document.activeElement.matches(':focus-visible'), outlineWidth: style.outlineWidth, outlineColor: style.outlineColor
  }; })()`);
  assert.equal(focus.visible, true);
  assert.equal(focus.outlineWidth, "2px");
  assert.equal(focus.outlineColor, "rgb(29, 95, 204)");
  await key("Enter", 13);
  await waitFor(() => client.evaluate("document.getElementById('preview-status').textContent.includes('Önizleme durumu güncellendi.')"), "klavye düğme eylemi");
  for (let index = 0; index < 3; index++) await key("Tab", 9);
  assert.equal(await client.evaluate("document.activeElement.id"), "preview-name", "Disabled ve loading düğmeler Tab sırasında atlanmalı.");
  await client.send("Input.insertText", { text: "Türkçe Çığ Örs Şükrü" });
  assert.equal(await client.evaluate("document.getElementById('preview-name').value"), "Türkçe Çığ Örs Şükrü");
  for (let index = 0; index < 3; index++) await key("Tab", 9);
  assert.equal(await client.evaluate("document.activeElement.id"), "dark-focus-button");
  const darkFocus = await client.evaluate(`(() => {const style = getComputedStyle(document.activeElement); return { color: style.outlineColor, shadow: style.boxShadow }; })()`);
  assert.equal(darkFocus.color, "rgb(200, 155, 60)");
  assert.ok(darkFocus.shadow.includes("rgb(255, 255, 255)"));

  await client.send("Emulation.setEmulatedMedia", { features: [{ name: "forced-colors", value: "active" }] });
  const forcedFocus = await client.evaluate("({outline: getComputedStyle(document.activeElement).outlineStyle, shadow: getComputedStyle(document.activeElement).boxShadow})");
  assert.equal(forcedFocus.outline, "solid");
  assert.equal(forcedFocus.shadow, "none");
  await client.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  assert.equal(await client.evaluate("getComputedStyle(document.querySelector('.ui-button__spinner')).animationName"), "none");
  const externalRequests = client.requests.filter((request) => /^https?:/.test(request) && !["localhost", "127.0.0.1", "[::1]"].includes(new URL(request).hostname));
  assert.deepEqual(externalRequests, [], "Font veya önizleme üçüncü tarafa istek göndermemeli.");
  assert.deepEqual(client.exceptions, [], "Tarayıcı çalışma zamanı hatası olmamalı.");

  const result = {
    passed: true, url, browser: version.product, viewports, semantics,
    fonts: fonts.fonts, keyboard: { skipLink: true, mainFocus: true, action: true, disabledSkipped: true, turkishInput: true },
    focus, darkFocus, forcedColors: true, reducedMotion: true, externalRequests,
    limitations: ["Gerçek mobil cihaz/Safari ve ekran okuyucu sesli çıktısı test edilmedi."],
  };
  await writeFile(path.join(cache, "ui-results.json"), `${JSON.stringify(result, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
} finally {
  if (client) {
    await client.send("Browser.close").catch(() => {});
    client.socket.close();
  }
  if (browser.exitCode === null && !browser.killed) browser.kill();
}
