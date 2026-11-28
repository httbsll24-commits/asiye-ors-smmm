import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { business } from "../src/config/business.ts";
import { getPublishedServices } from "../src/lib/content/catalog.ts";

// Same installed-browser/native-WebSocket approach as check-ui.mjs. That script
// runs the Phase 1 preview directly and has no importable CDP exports.
const url = process.env.UI_URL ?? "http://127.0.0.1:3000";
const localHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);
const pageUrl = new URL(url);
assert.ok(localHosts.has(pageUrl.hostname), "UI_URL yerel bir sunucuyu göstermeli.");
assert.ok(["http:", "https:"].includes(pageUrl.protocol));

const expectedPhone = `tel:${business.phone.e164}`;
const expectedAddress = business.address.display;
const expectedNavigation = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Kurumsal" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "#neden-biz", label: "Neden Biz" },
  { href: "#bilgi-merkezi", label: "Bilgi Merkezi" },
  { href: "#duyurular", label: "Duyurular" },
  { href: "/vergi-takvimi", label: "Vergi Takvimi" },
  { href: "#iletisim", label: "İletişim" },
];
const screenshotDirectory = "docs/reports/assets/faz-03";
const screenshots = [];
const ids = {
  toggle: "mobile-navigation-toggle",
  dialog: "mobile-navigation-dialog",
  close: "mobile-navigation-close",
  desktop: "desktop-navigation",
  mobile: "mobile-navigation",
};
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
assert.equal((await fetch(url)).status, 200, "Ana sayfa 200 yanıt vermeli.");

const cache = path.resolve(".cache");
await mkdir(cache, { recursive: true });
await mkdir(path.resolve(screenshotDirectory), { recursive: true });
const profile = await mkdtemp(path.join(cache, "chrome-phase3-"));
const browser = spawn(executable, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank",
], { windowsHide: true, stdio: "ignore" });
let browserError;
browser.on("error", (error) => { browserError = error; });
let client;
let latestLayout;

class CdpClient {
  id = 0;
  pending = new Map();
  exceptions = [];
  consoleErrors = [];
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
      } else if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
        this.consoleErrors.push(message.params.args.map((argument) => argument.value ?? argument.description).join(" "));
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
  for (let attempt = 0; attempt < 200; attempt++) {
    if (await check()) return;
    await delay(100);
  }
  throw new Error(`Zaman aşımı: ${label}`);
}

async function key(name, virtualCode, { shift = false } = {}) {
  const code = name === " " ? "Space" : name;
  const modifiers = shift ? 8 : 0;
  const text = name === "Enter" ? "\r" : name === " " ? " " : undefined;
  await client.send("Input.dispatchKeyEvent", {
    type: "keyDown", key: name, code, modifiers, windowsVirtualKeyCode: virtualCode,
    ...(text ? { text, unmodifiedText: text } : {}),
  });
  await client.send("Input.dispatchKeyEvent", {
    type: "keyUp", key: name, code, modifiers, windowsVirtualKeyCode: virtualCode,
  });
}

async function viewport(width, height = 900) {
  await client.send("Emulation.setDeviceMetricsOverride", {
    width, height, deviceScaleFactor: 1, mobile: false,
  });
  await client.evaluate("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))");
}

async function navigateHome() {
  await client.send("Page.navigate", { url: "about:blank" });
  await waitFor(() => client.evaluate("location.href === 'about:blank'"), "boş sayfa");
  await client.send("Page.navigate", { url });
  await waitFor(() => client.evaluate("document.readyState === 'complete' && !!document.querySelector('header') && !!document.getElementById('main-content')"), "ana sayfa yükleme");
  await client.evaluate("document.fonts.ready.then(() => true)");
}

async function captureScreenshot(filename, { fullPage = false } = {}) {
  let clip;
  if (fullPage) {
    const images = await client.evaluate(`Promise.all([...document.images].map(async image => {
      image.loading = 'eager';
      try { await image.decode(); } catch { /* Report the broken image below. */ }
      return { src: image.currentSrc || image.src, loaded: image.complete && image.naturalWidth > 0 };
    }))`);
    assert.ok(images.every((image) => image.loaded), `Ekran görüntüsünden önce yerel görseller yüklenmeli: ${JSON.stringify(images)}`);
    await client.evaluate("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))");
    const metrics = await client.send("Page.getLayoutMetrics");
    clip = {
      x: 0, y: 0, width: await client.evaluate("innerWidth"),
      height: Math.ceil(metrics.cssContentSize.height), scale: 1,
    };
  }
  const screenshot = await client.send("Page.captureScreenshot", {
    format: "png", captureBeyondViewport: fullPage, ...(clip ? { clip } : {}),
  });
  const destination = `${screenshotDirectory}/${filename}`;
  await writeFile(path.resolve(destination), Buffer.from(screenshot.data, "base64"));
  screenshots.push(destination);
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
  assert.ok(target, "Chromium sayfa hedefi bulunmalı.");
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  client = new CdpClient(socket);
  for (const domain of ["Page", "Runtime", "Network", "DOM", "CSS"]) await client.send(`${domain}.enable`);
  const version = await client.send("Browser.getVersion");
  await navigateHome();

  const viewports = [];
  for (const width of [320, 375, 768, 1024, 1440]) {
    await viewport(width);
    const layout = await client.evaluate(`(() => {
      const visible = element => {
        if (!element || element.closest('dialog:not([open])')) return false;
        for (let ancestor = element.parentElement; ancestor; ancestor = ancestor.parentElement) {
          if (ancestor.matches('details:not([open])') && !ancestor.querySelector(':scope > summary')?.contains(element)) return false;
        }
        if (typeof element.checkVisibility === 'function') {
          return element.checkVisibility({visibilityProperty: true, contentVisibilityAuto: true});
        }
        return element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden';
      };
      const describeTarget = element => {
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName, id: element.id,
          text: element.textContent.trim().replace(/\\s+/g, ' ').slice(0, 100),
          width: rect.width, height: rect.height
        };
      };
      const candidates = [...document.querySelectorAll('button, a.ui-button, a[href^="tel:"], header a[href="#iletisim"][aria-label]')];
      const inlineTextLink = element => element.tagName === 'A' && !element.matches('.ui-button, [role="button"]') && getComputedStyle(element).display === 'inline';
      const controls = candidates.filter(visible).filter(element => !inlineTextLink(element));
      const smallTargets = controls.map(describeTarget).filter(target => target.width < 44 || target.height < 44);
      const footerMinimum = innerWidth >= 1024 ? 24 : 44;
      const footerLinks = [...new Set(document.querySelectorAll('footer nav a, footer ul a'))].filter(visible);
      const smallFooterTargets = footerLinks.map(describeTarget).filter(target => target.width < footerMinimum || target.height < footerMinimum);
      const toggle = document.getElementById(${JSON.stringify(ids.toggle)});
      const desktop = document.getElementById(${JSON.stringify(ids.desktop)});
      return {
        width: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        mobileToggleVisible: visible(toggle),
        desktopNavigationVisible: visible(desktop),
        buttonTargets: smallTargets.length === 0,
        smallTargets,
        footerMinimum,
        footerLinkTargets: smallFooterTargets.length === 0,
        smallFooterTargets,
        excludedHiddenTargets: candidates.filter(element => !visible(element)).map(describeTarget),
        excludedInlineTextTargets: candidates.filter(visible).filter(inlineTextLink).map(describeTarget),
        overflowElements: [...document.querySelectorAll('header, main, footer, main section, main a, main summary')].filter(visible).filter(element => {
          const rect = element.getBoundingClientRect(); return rect.left < -1 || rect.right > innerWidth + 1;
        }).map(element => ({tag: element.tagName, id: element.id, text: element.textContent.trim().slice(0, 80)}))
      };
    })()`);
    latestLayout = layout;
    assert.ok(layout.scrollWidth <= layout.width, `${width}px yatay sayfa taşması`);
    assert.deepEqual(layout.overflowElements, [], `${width}px içerik taşması`);
    assert.ok(layout.buttonTargets, `${width}px görünür kontrol/CTA hedefleri en az 44×44 CSS px olmalı: ${JSON.stringify(layout.smallTargets)}`);
    assert.ok(layout.footerLinkTargets, `${width}px footer gezinme hedefleri en az ${layout.footerMinimum}×${layout.footerMinimum} CSS px olmalı: ${JSON.stringify(layout.smallFooterTargets)}`);
    assert.equal(layout.mobileToggleVisible, false, `${width}px hamburger düğmesi gizli olmalı`);
    assert.equal(layout.desktopNavigationVisible, true, `${width}px gezinme menüsü görünür olmalı`);
    await client.evaluate(`(() => {
      const nav = document.getElementById(${JSON.stringify(ids.desktop)});
      nav.scrollLeft = 0;
      nav.querySelectorAll('a')[nav.querySelectorAll('a').length - 2].focus();
    })()`);
    await key("Tab", 9);
    const menuAndSticky = await client.evaluate(`(() => {
      const nav = document.getElementById(${JSON.stringify(ids.desktop)});
      const links = [...nav.querySelectorAll('a')];
      const active = document.activeElement;
      const box = nav.getBoundingClientRect();
      const target = active.getBoundingClientRect();
      window.scrollTo(0, 700);
      return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve({
        links: links.length,
        focusedLast: active === links[links.length - 1],
        lastLinkVisible: target.left >= box.left - 1 && target.right <= box.right + 1,
        scrollable: nav.scrollWidth > nav.clientWidth,
        scrollLeft: nav.scrollLeft,
        targetSizesValid: links.every(link => { const r = link.getBoundingClientRect(); return r.width >= 44 && r.height >= 44; }),
        sticky: getComputedStyle(document.querySelector('header')).position === 'sticky',
        headerTop: document.querySelector('header').getBoundingClientRect().top,
        scrolled: window.scrollY > 0
      }))));
    })()`);
    assert.equal(menuAndSticky.links, expectedNavigation.length, `${width}px menü tüm bağlantıları içermeli`);
    assert.equal(menuAndSticky.focusedLast, true, `${width}px Tab son menü bağlantısına ulaşmalı`);
    assert.equal(menuAndSticky.lastLinkVisible, true, `${width}px klavye odağındaki bağlantı görünür olmalı`);
    assert.equal(menuAndSticky.targetSizesValid, true, `${width}px menü bağlantıları en az 44×44 CSS px olmalı`);
    if (menuAndSticky.scrollable) assert.ok(menuAndSticky.scrollLeft > 0, `${width}px odaklanan bağlantı için menü kaymalı`);
    assert.ok(menuAndSticky.sticky && menuAndSticky.scrolled && Math.abs(menuAndSticky.headerTop) <= 1, `${width}px başlık kaydırmada üstte sabit kalmalı: ${JSON.stringify(menuAndSticky)}`);
    layout.menuAndSticky = menuAndSticky;
    await client.evaluate("window.scrollTo(0, 0)");
    viewports.push(layout);
    if (width === 320 || width === 1440) {
      await captureScreenshot(width === 320 ? "header-check-mobile-320.png" : "header-check-desktop-1440.png", { fullPage: true });
    }
  }

  const semantics = await client.evaluate(`(() => {
    const links = [...document.querySelectorAll('a[href]')];
    const normalize = value => value.replace(/\\s+/g, ' ').trim();
    const header = document.querySelector('header');
    const brand = header.querySelector('a[href="/"][aria-label]');
    const headerContactCta = header.querySelector('a[href="#iletisim"][aria-label]');
    const footer = document.querySelector('footer');
    const mainText = document.querySelector('main').textContent.toLocaleLowerCase('tr-TR');
    const hero = document.querySelector('section[aria-labelledby="hero-heading"]');
    const heroImages = [...(hero?.querySelectorAll('img') ?? [])];
    const overview = document.getElementById('financial-overview');
    const overviewText = normalize(overview?.textContent ?? '');
    const exchange = document.getElementById('exchange-rates');
    const unavailableIds = ['duyurular', 'contact-map'];
    const navigation = selector => [...document.querySelectorAll(selector + ' a[href]')].map(link => ({
      href: link.getAttribute('href'), text: normalize(link.textContent), current: link.getAttribute('aria-current')
    }));
    const allIds = [...document.querySelectorAll('[id]')].map(element => element.id);
    const fragments = links.filter(link => {
      const destination = new URL(link.href);
      return destination.origin === location.origin && destination.pathname === location.pathname && !!destination.hash;
    });
    return {
      lang: document.documentElement.lang,
      headerCount: document.querySelectorAll('header').length,
      mainCount: document.querySelectorAll('main').length,
      footerCount: document.querySelectorAll('footer').length,
      h1Count: document.querySelectorAll('h1').length,
      duplicateIds: allIds.filter((id, index) => allIds.indexOf(id) !== index),
      skipLinkCount: document.querySelectorAll('a.skip-link[href="#main-content"]').length,
      headerBrand: { text: normalize(brand?.textContent ?? ''), label: brand?.getAttribute('aria-label') },
      headerText: normalize(header.textContent),
      headerContactCta: { href: headerContactCta?.getAttribute('href'), label: headerContactCta?.getAttribute('aria-label') || normalize(headerContactCta?.textContent ?? '') },
      desktopNavigation: navigation('#${ids.desktop}'),
      mobileNavigation: navigation('#${ids.mobile}'),
      prematurePageLinks: links.filter(link => link.origin === location.origin && ['/bilgi-merkezi', '/duyurular'].includes(link.pathname.replace(/\\/$/, ''))).map(link => link.getAttribute('href')),
      heroCtas: [...(hero?.querySelectorAll('a[href]') ?? [])].map(link => link.getAttribute('href')),
      whyUsSection: !!document.getElementById('neden-biz'),
      financialOverview: {
        illustrative: overview?.getAttribute('data-illustrative'),
        months: [...(overview?.querySelectorAll('[data-month]') ?? [])].map(month => month.getAttribute('data-month')),
        hasIllustrativeLabel: /temsili|genel bilgilendirme görünümü/i.test(overviewText),
        progressControls: overview?.querySelectorAll('progress, meter, [role="progressbar"]').length ?? 0,
        unsupportedCounts: overviewText.match(/\\d+\\s*\\/\\s*12\\b|\\d+(?:[.,]\\d+)?\\s*%|%\\s*\\d+|\\d+\\s*(?:müşteri|tamamlanan|tamamlandı|beyanname|işlem)/giu) ?? [],
        currencyAmounts: overviewText.match(/[₺$€]\\s*\\d|\\d[\\d.,]*\\s*(?:₺|(?:TL|USD|EUR)\\b)/gu) ?? [],
      },
      unavailableData: unavailableIds.map(id => {
        const element = document.getElementById(id);
        return { id, status: element?.getAttribute('data-status'), hasExplanation: !!normalize(element?.textContent ?? '') };
      }),
      unavailableExchangeAmounts: normalize(exchange?.textContent ?? '').match(/[₺$€]\\s*\\d|\\d[\\d.,]*\\s*(?:₺|(?:TL|USD|EUR)\\b)|(?:USD|EUR|GBP)(?:\\s*\\/\\s*TRY)?[:\\s]+\\d/gu) ?? [],
      exchange: {
        status: exchange?.getAttribute('data-status'),
        text: normalize(exchange?.textContent ?? ''),
        source: exchange?.querySelector('a[href^="https://www.tcmb.gov.tr/"]')?.href ?? ''
      },
      pendingServiceCardCount: document.querySelectorAll('#hizmetler [data-service-id]').length,
      noEmbeddedMap: document.querySelectorAll('#contact-map iframe').length === 0,
      mainFocusable: document.getElementById('main-content').getAttribute('tabindex') === '-1',
      brokenFragments: fragments.filter(link => !document.getElementById(decodeURIComponent(new URL(link.href).hash.slice(1)))).map(link => link.getAttribute('href')),
      invalidHrefs: links.map(link => link.getAttribute('href')).filter(href => !href || href === '#' || /^(javascript|data):/i.test(href)),
      phoneLinks: links.filter(link => link.protocol === 'tel:').map(link => link.getAttribute('href')),
      footerPhone: footer?.querySelector('a[href=${JSON.stringify(expectedPhone)}]')?.textContent.trim(),
      footerText: normalize(footer?.textContent ?? ''),
      unverifiedChannelLinks: links.filter(link => /^mailto:/i.test(link.href) || /(?:wa\\.me|whatsapp\\.com|instagram\\.com|facebook\\.com|linkedin\\.com|maps\\.google|maps\\.app\\.goo\\.gl)/i.test(link.href)).map(link => link.href),
      localRoutes: [...new Set(links.filter(link => link.origin === location.origin).map(link => link.pathname + link.search))],
      imageAlt: [...document.querySelectorAll('img')].every(image => image.hasAttribute('alt')),
      decorativeHeroImages: heroImages.every(image => image.getAttribute('alt') === ''),
      remoteImages: [...document.images].filter(image => new URL(image.currentSrc || image.src).origin !== location.origin).map(image => image.currentSrc || image.src),
      unverifiedServiceClaims: ['Vergi danışmanlığı', 'Şirket kuruluşu', 'E-fatura ve e-dönüşüm'].filter(claim => mainText.includes(claim.toLocaleLowerCase('tr-TR'))),
      noContactForm: document.querySelectorAll('form').length === 0,
      previewNoindex: document.querySelector('meta[name="robots"]')?.content.includes('noindex') ?? false
    };
  })()`);
  assert.equal(semantics.lang, "tr");
  for (const property of ["headerCount", "mainCount", "footerCount", "h1Count", "skipLinkCount"]) {
    assert.equal(semantics[property], 1, property);
  }
  for (const property of ["duplicateIds", "brokenFragments", "invalidHrefs", "unverifiedChannelLinks", "unverifiedServiceClaims", "prematurePageLinks", "remoteImages"]) {
    assert.deepEqual(semantics[property], [], property);
  }
  for (const property of ["mainFocusable", "imageAlt", "decorativeHeroImages", "whyUsSection", "noEmbeddedMap", "noContactForm", "previewNoindex"]) {
    assert.equal(semantics[property], true, property);
  }
  assert.equal(semantics.financialOverview.illustrative, "true", "Mali süreç paneli temsili olarak işaretlenmeli.");
  assert.deepEqual(semantics.financialOverview.months, Array.from({ length: 12 }, (_, index) => String(index + 1)), "Temsili panel 12 ayı sırayla göstermeli.");
  assert.equal(semantics.financialOverview.hasIllustrativeLabel, true, "Temsili panel açıklaması ziyaretçiye görünür metinde bulunmalı.");
  assert.equal(semantics.financialOverview.progressControls, 0, "Temsili panel gerçek ilerleme kontrolü göstermemeli.");
  assert.deepEqual(semantics.financialOverview.unsupportedCounts, [], "Doğrulanmamış ilerleme/tamamlanma/müşteri sayacı olmamalı.");
  assert.deepEqual(semantics.financialOverview.currencyAmounts, [], "Temsili panel gerçek tutar izlenimi veren para değeri içermemeli.");
  assert.ok(semantics.unavailableData.every((item) => item.status === "unavailable" && item.hasExplanation), `Veri ve harita alanları açıklamalı boş durumda olmalı: ${JSON.stringify(semantics.unavailableData)}`);
  assert.ok(["available", "unavailable", "loading"].includes(semantics.exchange.status), "Kur durumu tanımlı olmalı.");
  assert.ok(semantics.exchange.source, "Kur alanı TCMB kaynağına bağlantı vermeli.");
  if (semantics.exchange.status === "available") {
    assert.match(semantics.exchange.text, /Bülten tarihi:\s*\d{2}\.\d{2}\.\d{4}/, "Kur bülteni tarihi görünmeli.");
    assert.match(semantics.exchange.text, /anlık piyasa fiyatı değildir/i, "Günlük gösterge kurunun niteliği açıklanmalı.");
  } else {
    assert.deepEqual(semantics.unavailableExchangeAmounts, [], "Kur yokken tutar gösterilmemeli.");
  }
  assert.equal(semantics.pendingServiceCardCount, getPublishedServices().length, "Ana sayfa yalnız yayımlanabilir hizmet kayıtlarını göstermeli.");
  assert.ok(semantics.headerBrand.text.includes(business.name), "Header marka adı merkezi işletme bilgisinden gelmeli.");
  assert.ok(semantics.headerBrand.text.includes(business.legalTitle), "Header mesleki unvanı merkezi işletme bilgisiyle eşleşmeli.");
  assert.equal(semantics.headerBrand.label, `${business.name} ana sayfa`);
  assert.ok(semantics.headerText.includes(business.phone.display), "Header bilgi şeridi merkezi telefon numarasını göstermeli.");
  assert.equal(semantics.headerContactCta.href, "#iletisim");
  assert.equal(semantics.headerContactCta.label, "İletişime geçin");
  assert.deepEqual(semantics.heroCtas, [expectedPhone, "#hizmetler"], "Hero birincil CTA telefon, ikinci CTA gerçek hizmet yaklaşımı bölümüne gitmeli.");
  for (const navigation of [semantics.desktopNavigation, semantics.mobileNavigation]) {
    assert.deepEqual(navigation.map((item) => item.href), expectedNavigation.map((item) => item.href));
    assert.ok(navigation.every((item, index) => item.text.includes(expectedNavigation[index].label)), "Masaüstü/mobil menü onaylanan etiketleri göstermeli.");
    assert.equal(navigation[0].current, "page", "Ana Sayfa ilk yüklemede aria-current=page olmalı.");
    assert.ok(navigation.slice(1).every((item) => item.current === null), "İlk yüklemede fragment bağlantıları aktif sayılmamalı.");
  }
  assert.ok(semantics.phoneLinks.length >= 2, "Telefon ana sayfada ve footer'da erişilebilir olmalı.");
  assert.ok(semantics.phoneLinks.every((href) => href === expectedPhone), "Tüm tel bağlantıları doğrulanmış aynı numarayı kullanmalı.");
  assert.equal(semantics.footerPhone, business.phone.display);
  assert.ok(semantics.footerText.includes(expectedAddress), "Footer doğrulanmış tam adresi içermeli.");
  const doc = await client.send("DOM.getDocument");
  const fontNode = await client.send("DOM.querySelector", { nodeId: doc.root.nodeId, selector: "#hero-heading" });
  const fonts = await client.send("CSS.getPlatformFontsForNode", { nodeId: fontNode.nodeId });
  assert.ok(fonts.fonts.some((font) => font.isCustomFont && /Inter/i.test(font.familyName)), "Türkçe ana başlık yerel Inter ile işlenmeli.");
  const localRoutes = [];
  for (const route of semantics.localRoutes) {
    const destination = new URL(route, url);
    const response = await fetch(destination);
    assert.equal(response.status, 200, `Yerel bağlantı çalışmalı: ${route}`);
    localRoutes.push({ route, status: response.status });
  }

  await viewport(375);
  await navigateHome();
  await client.send("Page.bringToFront");
  await key("Tab", 9);
  assert.ok(await client.evaluate("document.activeElement.classList.contains('skip-link')"), "İlk Tab ana içeriğe geç bağlantısına gitmeli.");
  assert.ok(await client.evaluate("document.activeElement.getBoundingClientRect().top >= 0"), "Skip link odakta görünür olmalı.");
  await key("Enter", 13);
  assert.equal(await client.evaluate("document.activeElement.id"), "main-content");

  await client.evaluate("window.scrollTo(0, 0)");
  await client.evaluate("document.querySelector('#desktop-navigation a[href=\"#neden-biz\"]').focus()");
  await key("Enter", 13);
  await waitFor(() => client.evaluate("location.hash === '#neden-biz'"), "menüden bölüm hedefine geçiş");
  await waitFor(() => client.evaluate("document.querySelector('#desktop-navigation a[href=\"#neden-biz\"]').getAttribute('aria-current') === 'location'"), "aktif bölüm göstergesi");
  const anchorGeometry = await client.evaluate("({ targetTop: document.getElementById('neden-biz').getBoundingClientRect().top, headerBottom: document.querySelector('header').getBoundingClientRect().bottom })");
  assert.ok(anchorGeometry.targetTop >= anchorGeometry.headerBottom - 1, "Bölüm başlığı yapışkan menünün altında kalmamalı.");

  const faqCount = await client.evaluate("document.querySelectorAll('main details').length");
  assert.equal(faqCount, 6, "Ana sayfada altı klavyeyle erişilebilir SSS olmalı.");
  for (let index = 0; index < faqCount; index++) {
    await client.evaluate(`(() => {
      const detail = document.querySelectorAll('main details')[${index}];
      detail.open = false; detail.querySelector('summary').focus();
    })()`);
    await key("Enter", 13);
    assert.equal(await client.evaluate(`document.querySelectorAll('main details')[${index}].open`), true, "Enter SSS yanıtını açmalı.");
    await key(" ", 32);
    assert.equal(await client.evaluate(`document.querySelectorAll('main details')[${index}].open`), false, "Space SSS yanıtını kapatmalı.");
  }

  const calendarLayouts = [];
  const calendarUrl = new URL('/vergi-takvimi', url).href;
  await client.send("Page.navigate", { url: calendarUrl });
  await waitFor(() => client.evaluate("document.readyState === 'complete' && location.pathname === '/vergi-takvimi' && !!document.getElementById('filter-heading')"), "vergi takvimi sayfası");
  await client.evaluate("document.fonts.ready.then(() => true)");
  for (const width of [320, 375, 768, 1440]) {
    await viewport(width);
    const layout = await client.evaluate(`(() => {
      const filter = document.querySelector('aside[aria-labelledby="filter-heading"]');
      const filterBounds = filter.getBoundingClientRect();
      const controls = [...filter.querySelectorAll('input, button, a')];
      const boxes = controls.map(element => {
        const rect = element.getBoundingClientRect();
        return { name: element.name || element.textContent.trim(), left: rect.left, right: rect.right, width: rect.width, height: rect.height,
          withinFilter: rect.left >= filterBounds.left - 1 && rect.right <= filterBounds.right + 1,
          withinViewport: rect.left >= -1 && rect.right <= innerWidth + 1 };
      });
      return {
        width: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        filterLeft: filterBounds.left, filterRight: filterBounds.right,
        filterInViewport: filterBounds.left >= -1 && filterBounds.right <= innerWidth + 1,
        monthInput: !!filter.querySelector('input[name="ay"][type="month"]'),
        searchInput: !!filter.querySelector('input[name="ara"][type="search"]'),
        pastInput: !!filter.querySelector('input[name="gecmis"][type="checkbox"]'),
        submit: !!filter.querySelector('button[type="submit"]'),
        reset: !!filter.querySelector('a[href="/vergi-takvimi"]'),
        results: !!document.getElementById('results-heading'),
        controls: boxes,
        overflowElements: [...document.querySelectorAll('main, main section, main aside, main input, main button, main a')].filter(element => {
          const rect = element.getBoundingClientRect(); return rect.left < -1 || rect.right > innerWidth + 1;
        }).map(element => ({tag: element.tagName, text: (element.name || element.textContent).trim().slice(0, 80), right: element.getBoundingClientRect().right}))
      };
    })()`);
    assert.ok(layout.scrollWidth <= layout.width, `Vergi takvimi ${width}px yatay sayfa taşması: ${JSON.stringify(layout)}`);
    assert.ok(layout.filterInViewport, `Vergi takvimi ${width}px filtre alanı ekran içinde olmalı: ${JSON.stringify(layout)}`);
    for (const property of ['monthInput', 'searchInput', 'pastInput', 'submit', 'reset', 'results']) {
      assert.equal(layout[property], true, `Vergi takvimi ${width}px ${property}`);
    }
    assert.ok(layout.controls.every(control => control.width > 0 && control.height > 0 && control.withinFilter && control.withinViewport), `Vergi takvimi ${width}px filtre kontrolleri kırpılmamalı: ${JSON.stringify(layout.controls)}`);
    assert.deepEqual(layout.overflowElements, [], `Vergi takvimi ${width}px görünür içerik ekranı aşmamalı`);
    calendarLayouts.push(layout);
    if (width === 320) await captureScreenshot('header-check-calendar-mobile-320.png', { fullPage: true });
  }

  const externalRequests = client.requests.filter((request) => /^https?:/.test(request) && !localHosts.has(new URL(request).hostname));
  assert.deepEqual(externalRequests, [], "Ana sayfa doğrulanmamış üçüncü taraf isteği göndermemeli.");
  assert.deepEqual(client.exceptions, [], "Tarayıcı çalışma zamanı hatası olmamalı.");
  assert.deepEqual(client.consoleErrors, [], "Hydration veya tarayıcı konsol hatası olmamalı.");
  const result = {
    passed: true, url, browser: version.product, viewports, calendarLayouts, semantics, localRoutes, fonts: fonts.fonts,
    keyboard: {
      skipLink: true, mainFocus: true, visibleNavigation: true, stickyHeader: true,
      keyboardScrollableNavigation: true, anchorGeometry, faqCount,
    },
    externalRequests, exceptions: client.exceptions, consoleErrors: client.consoleErrors,
    screenshots,
    limitations: ["Viewport emülasyonu gerçek Android/iOS cihazı değildir; Safari ve ekran okuyucu sesli çıktısı test edilmedi."],
  };
  await writeFile(path.join(cache, "home-results.json"), `${JSON.stringify(result, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
} catch (error) {
  await writeFile(path.join(cache, "home-results.json"), `${JSON.stringify({
    passed: false, url, error: error.message, latestLayout, screenshots,
    exceptions: client?.exceptions ?? [], consoleErrors: client?.consoleErrors ?? [],
  }, null, 2)}\n`);
  throw error;
} finally {
  if (client) {
    await client.send("Browser.close").catch(() => {});
    client.socket.close();
  }
  if (browser.exitCode === null && !browser.killed) browser.kill();
}
