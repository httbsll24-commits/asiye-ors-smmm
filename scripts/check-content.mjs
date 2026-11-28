import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { business } from "../src/config/business.ts";
import {
  footerApproachItems,
  footerNavigationItems,
  getNavigationItems,
  resolveNavigationHref,
} from "../src/config/navigation.ts";
import { serviceCatalog } from "../src/content/services.ts";
import {
  getIstanbulDate,
  getPublishedFaqs,
  getPublishedServiceBySlug,
  getPublishedServices,
  getRelatedServices,
  getServiceFaqs,
  getServiceStaticParams,
} from "../src/lib/content/catalog.ts";
import { isVerificationPublishable } from "../src/lib/content/validation.ts";

// HTTP/HTML verification only. This script never starts a server or browser.
const artifactPath = fileURLToPath(new URL(
  "../docs/reports/assets/faz-03/http-results.json",
  import.meta.url,
));
const asOfDate = getIstanbulDate();
const publishedServices = getPublishedServices(asOfDate);
const publishedFaqs = getPublishedFaqs(asOfDate);
const publishedSlugs = new Set(publishedServices.map((service) => service.slug));
const unpublishedServices = serviceCatalog.filter((service) => !publishedSlugs.has(service.slug));
const primaryPaths = ["/", "/hakkimizda", "/hizmetler", "/sikca-sorulan-sorular"];
const servicePath = (service) => `/hizmetler/${service.slug}`;
const publicPaths = new Set([...primaryPaths, ...publishedServices.map(servicePath)]);
let missingSlug = "faz-03-bulunamayan-hizmet";
while (serviceCatalog.some((service) => service.slug === missingSlug)) missingSlug += "-yok";
const missingPaths = [`/hizmetler/${missingSlug}`, "/admin", "/calc", "/admin/calc"];
const allowedPaths = new Set([
  ...publicPaths,
  ...unpublishedServices.map(servicePath),
  ...missingPaths,
]);
const localHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);
const productionOrigin = new URL(business.siteUrl).origin;
const cache = new Map();
const requests = [];
const checks = [];
const report = {
  phase: 3,
  generatedAt: new Date().toISOString(),
  timeZone: "Europe/Istanbul",
  catalogDate: asOfDate,
  status: "running",
  checks,
  requests,
  publishedServiceSlugs: [...publishedSlugs],
  unpublishedServiceSlugs: unpublishedServices.map((service) => service.slug),
  faqCount: publishedFaqs.length,
  limitations: [
    "Salt okunur HTTP ve HTML kontrolüdür; JavaScript, görsel düzen, odak ve ekran okuyucu davranışını test etmez.",
    "Dış siteler ve iletişim kanalları açılmaz; yalnız yapılandırılmış hedefleri kontrol edilir.",
  ],
};
let baseUrl;

function verify(name, operation) {
  try {
    const details = operation();
    checks.push({ name, status: "passed", ...(details === undefined ? {} : { details }) });
    return details;
  } catch (error) {
    checks.push({ name, status: "failed", error: error.message });
    throw error;
  }
}

const entities = {
  amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " ",
  ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", hellip: "…",
};

function decodeHtml(value) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    if (entity.startsWith("#")) {
      const hexadecimal = entity[1].toLowerCase() === "x";
      const point = Number.parseInt(entity.slice(hexadecimal ? 2 : 1), hexadecimal ? 16 : 10);
      return point >= 0 && point <= 0x10ffff ? String.fromCodePoint(point) : match;
    }
    return entities[entity.toLowerCase()] ?? match;
  });
}

function normalize(value) {
  return value.replace(/\s+/gu, " ").trim();
}

function parseAttributes(source) {
  const attributes = {};
  const pattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  for (const match of source.matchAll(pattern)) {
    attributes[match[1].toLowerCase()] = decodeHtml(match[2] ?? match[3] ?? match[4] ?? "");
  }
  return attributes;
}

function parseHtml(html) {
  // Raw script/style text must not be treated as rendered links, IDs or content.
  const source = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
  const root = { tag: "#document", attrs: {}, children: [] };
  const stack = [root];
  const nodes = [];
  const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  const pattern = /<\/?([a-z][\w:-]*)\b((?:[^"'<>]|"[^"]*"|'[^']*')*)>/gi;
  let previousEnd = 0;

  for (const match of source.matchAll(pattern)) {
    if (match.index > previousEnd) stack.at(-1).children.push(source.slice(previousEnd, match.index));
    previousEnd = match.index + match[0].length;
    const tag = match[1].toLowerCase();
    if (match[0].startsWith("</")) {
      const index = stack.findLastIndex((node) => node.tag === tag);
      if (index > 0) stack.length = index;
      continue;
    }
    const node = { tag, attrs: parseAttributes(match[2]), children: [] };
    stack.at(-1).children.push(node);
    nodes.push(node);
    if (!voidTags.has(tag) && !match[0].endsWith("/>")) stack.push(node);
  }
  if (previousEnd < source.length) stack.at(-1).children.push(source.slice(previousEnd));
  return { root, nodes };
}

function textContent(node) {
  if (typeof node === "string") return decodeHtml(node);
  if (node.attrs["aria-hidden"] === "true" || "hidden" in node.attrs) return "";
  return normalize(node.children.map(textContent).join(" "));
}

function descendants(node, tag) {
  return node.children.flatMap((child) => typeof child === "string" ? [] : [
    ...(tag === undefined || child.tag === tag ? [child] : []),
    ...descendants(child, tag),
  ]);
}

function one(nodes, label) {
  assert.equal(nodes.length, 1, `${label}: odaklanan öğeden tam bir tane bulunmalı.`);
  return nodes[0];
}

function byId(page, id) {
  return one(page.document.nodes.filter((node) => node.attrs.id === id), `${page.pathname} #${id}`);
}

function tags(page, tag) {
  return page.document.nodes.filter((node) => node.tag === tag);
}

function metaValues(page, name) {
  return tags(page, "meta")
    .filter((node) => node.attrs.name?.toLowerCase() === name)
    .map((node) => normalize(node.attrs.content ?? ""));
}

function requireNoindex(page) {
  const robots = metaValues(page, "robots").map((value) => value.toLowerCase().split(/[\s,]+/));
  assert.ok(robots.some((tokens) => tokens.includes("noindex")), `${page.pathname}: noindex gerekli.`);
  assert.ok(robots.every((tokens) => !tokens.includes("index")), `${page.pathname}: çelişen index yönergesi var.`);
}

async function loadPath(pathname) {
  assert.ok(allowedPaths.has(pathname), `İzin verilmeyen HTTP yolu: ${pathname}`);
  const target = new URL(pathname, baseUrl);
  assert.equal(target.origin, baseUrl.origin, "HTTP kontrolü yerel origin içinde kalmalı.");
  assert.equal(target.pathname, pathname, "HTTP yolu normalize edilerek başka bir hedefe dönüşmemeli.");
  assert.equal(target.search, "");
  assert.equal(target.hash, "");

  if (!cache.has(pathname)) {
    cache.set(pathname, (async () => {
      const response = await fetch(target, {
        redirect: "manual",
        signal: AbortSignal.timeout(20_000),
        headers: { accept: "text/html", "user-agent": "AsiyeOrs-Phase3-Local-HTML-QA" },
      });
      requests.push({ pathname, status: response.status });
      assert.match(response.headers.get("content-type") ?? "", /text\/html/i, `${pathname}: HTML yanıtı gerekli.`);
      const html = await response.text();
      return { pathname, status: response.status, document: parseHtml(html) };
    })());
  }
  return cache.get(pathname);
}

function checkChannels(page) {
  const anchors = tags(page, "a");
  const telephoneLinks = anchors.filter((node) => node.attrs.href?.startsWith("tel:"));
  assert.ok(telephoneLinks.length > 0, `${page.pathname}: doğrulanmış telefon bağlantısı bulunmalı.`);
  for (const node of telephoneLinks) assert.equal(node.attrs.href, `tel:${business.phone.e164}`);

  for (const node of anchors) {
    const href = node.attrs.href ?? "";
    if (href.startsWith("mailto:")) {
      assert.ok(business.email && isVerificationPublishable(business.verification.email), "Teyitsiz e-posta bağlantısı yayımlanamaz.");
      assert.equal(href, `mailto:${business.email}`);
    }
    if (/wa\.me|whatsapp\.com|^whatsapp:/i.test(href)) {
      assert.ok(business.whatsapp.enabled && isVerificationPublishable(business.whatsapp.verification), "Teyitsiz WhatsApp bağlantısı yayımlanamaz.");
    }
    if (/https?:\/\/(?:www\.)?(?:facebook|instagram|linkedin|twitter|x|youtube|tiktok)\.com\//i.test(href)) {
      assert.ok(isVerificationPublishable(business.verification.socialLinks) && business.socialLinks.includes(href), "Teyitsiz sosyal hesap bağlantısı yayımlanamaz.");
    }
    if (/https?:.*(?:google\.[^/]+\/maps|maps\.google|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(href)) {
      assert.ok(business.mapUrl && isVerificationPublishable(business.verification.mapUrl), "Teyitsiz harita bağlantısı yayımlanamaz.");
      assert.equal(href, business.mapUrl);
    }
  }
  for (const node of tags(page, "iframe")) {
    if (/google|maps/i.test(node.attrs.src ?? "")) {
      assert.ok(business.mapUrl && isVerificationPublishable(business.verification.mapUrl), "Teyitsiz harita gömülemez.");
    }
  }
}

function checkNavigation(page) {
  const expected = getNavigationItems(page.pathname);
  assert.equal(expected.length, 8, "Header sekiz ana gezinme öğesi içermeli.");
  for (const id of ["desktop-navigation", "mobile-navigation"]) {
    const actual = descendants(byId(page, id), "a").map((node) => ({
      href: node.attrs.href,
      label: textContent(node),
    }));
    assert.deepEqual(actual, expected, `${page.pathname} #${id}: gezinme sözleşmesi farklı.`);
    for (const node of descendants(byId(page, id), "a")) {
      const href = node.attrs.href;
      const expectedCurrent = href === page.pathname ? "page" : (
        href === "/hizmetler" && page.pathname.startsWith("/hizmetler/") ? "location" : undefined
      );
      assert.equal(node.attrs["aria-current"], expectedCurrent, `${page.pathname}: sunucu aktif sayfa durumu yanlış.`);
    }
  }

  const footer = one(tags(page, "footer"), `${page.pathname} footer`);
  const footerHrefs = new Set(descendants(footer, "a").map((node) => node.attrs.href));
  for (const item of [...footerNavigationItems, ...footerApproachItems]) {
    assert.ok(footerHrefs.has(resolveNavigationHref(item.href, page.pathname)), `${page.pathname}: footer bağlantısı eksik: ${item.label}`);
  }
}

function checkPage(page) {
  assert.equal(page.status, 200, `${page.pathname}: 200 yanıtı gerekli.`);
  const html = one(tags(page, "html"), `${page.pathname} html`);
  assert.equal(html.attrs.lang, "tr");
  const main = one(tags(page, "main"), `${page.pathname} main`);
  one(tags(page, "h1"), `${page.pathname} h1`);
  one(tags(page, "header"), `${page.pathname} header`);
  one(tags(page, "footer"), `${page.pathname} footer`);
  assert.ok(textContent(one(tags(page, "h1"), "h1")).length > 0);

  const ids = page.document.nodes.flatMap((node) => node.attrs.id === undefined ? [] : [node.attrs.id]);
  assert.equal(new Set(ids).size, ids.length, `${page.pathname}: yinelenen ID var.`);
  const idSet = new Set(ids);
  for (const node of page.document.nodes) {
    for (const attribute of ["aria-labelledby", "aria-describedby", "aria-controls"]) {
      for (const id of (node.attrs[attribute] ?? "").split(/\s+/).filter(Boolean)) {
        assert.ok(idSet.has(id), `${page.pathname}: ${attribute} bulunamayan #${id} hedefine gidiyor.`);
      }
    }
  }

  page.title = textContent(one(tags(page, "title"), `${page.pathname} title`));
  page.description = one(metaValues(page, "description"), `${page.pathname} description`);
  assert.ok(page.title.length > 0 && page.description.length > 0);
  const canonicals = tags(page, "link").filter((node) => node.attrs.rel?.split(/\s+/).includes("canonical"));
  if (page.pathname !== "/" || canonicals.length > 0) {
    page.canonical = one(canonicals, `${page.pathname} canonical`).attrs.href;
    assert.equal(page.canonical, new URL(page.pathname, business.siteUrl).href, `${page.pathname}: canonical yanlış.`);
  }
  requireNoindex(page);
  checkChannels(page);
  checkNavigation(page);
  page.mainText = textContent(main);
  for (const service of unpublishedServices) {
    assert.ok(!page.mainText.includes(normalize(service.title)), `${page.pathname}: yayımlanmayan hizmet başlığı görünüyor: ${service.title}`);
  }
  return { title: page.title, description: page.description, canonical: page.canonical ?? null, ids: ids.length };
}

async function checkLinks(page) {
  let internalLinks = 0;
  let fragments = 0;
  for (const node of tags(page, "a")) {
    const href = node.attrs.href;
    assert.ok(href && href !== "#", `${page.pathname}: boş/yer tutucu bağlantı var.`);
    if (/^(?:tel|mailto|whatsapp):/i.test(href)) continue;
    const target = new URL(href, new URL(page.pathname, baseUrl));
    assert.ok(["http:", "https:"].includes(target.protocol), `${page.pathname}: desteklenmeyen bağlantı protokolü.`);
    if (target.origin !== baseUrl.origin && target.origin !== productionOrigin) continue;
    assert.equal(target.search, "", `${page.pathname}: beklenmeyen sorgulu yerel bağlantı.`);
    assert.ok(publicPaths.has(target.pathname), `${page.pathname}: yayımlanmamış/izin verilmeyen sayfaya bağlantı: ${target.pathname}`);
    const linked = await loadPath(target.pathname);
    assert.equal(linked.status, 200, `${page.pathname} → ${target.pathname}: bağlantı çalışmıyor.`);
    internalLinks++;
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1));
      assert.ok(linked.document.nodes.some((element) => element.attrs.id === id), `${page.pathname} → ${target.pathname}#${id}: hedef yok.`);
      fragments++;
    }
  }
  return { internalLinks, fragments };
}

function faqPairs(node) {
  return descendants(node, "details").map((detail) => {
    const summary = one(detail.children.filter((child) => typeof child !== "string" && child.tag === "summary"), "SSS summary");
    return {
      question: textContent(summary),
      answer: textContent({ ...detail, children: detail.children.filter((child) => child !== summary) }),
    };
  });
}

async function main() {
  verify("Yerel origin ve sınırlı HTTP yolları", () => {
    baseUrl = new URL(process.env.UI_URL ?? "http://127.0.0.1:3001");
    assert.ok(localHosts.has(baseUrl.hostname), "UI_URL yalnız localhost/loopback sunucusunu göstermeli.");
    assert.ok(["http:", "https:"].includes(baseUrl.protocol));
    assert.equal(baseUrl.username, "");
    assert.equal(baseUrl.password, "");
    assert.equal(baseUrl.pathname, "/", "UI_URL site kökünü göstermeli.");
    assert.equal(baseUrl.search, "");
    assert.equal(baseUrl.hash, "");
    report.baseUrl = baseUrl.origin;
    return { origin: baseUrl.origin, allowedPathCount: allowedPaths.size };
  });

  verify("Statik hizmet parametreleri yalnız yayımlanabilir katalogdan gelir", () => {
    const params = getServiceStaticParams(asOfDate);
    assert.ok(params.every((item) => Object.keys(item).length === 1 && typeof item.slug === "string"));
    assert.deepEqual(params.map((item) => item.slug).toSorted(), [...publishedSlugs].toSorted());
    assert.equal(params.length, publishedSlugs.size);
    for (const service of publishedServices) assert.equal(getPublishedServiceBySlug(service.slug, asOfDate)?.id, service.id);
    return { published: publishedServices.length, unpublished: unpublishedServices.length };
  });

  const pages = await Promise.all([...publicPaths].map(loadPath));
  for (const page of pages) verify(`${page.pathname}: HTTP, semantik HTML, metadata, gezinme ve bilgi durumu`, () => checkPage(page));
  verify("Sayfa title, description ve canonical değerleri benzersiz", () => {
    for (const property of ["title", "description", "canonical"]) {
      const values = pages.map((page) => page[property]).filter(Boolean);
      assert.equal(new Set(values).size, values.length, `Yinelenen ${property} var.`);
    }
    return { pages: pages.length };
  });

  for (const page of pages) {
    try {
      const details = await checkLinks(page);
      checks.push({ name: `${page.pathname}: yerel bağlantılar ve fragment hedefleri`, status: "passed", details });
    } catch (error) {
      checks.push({ name: `${page.pathname}: yerel bağlantılar ve fragment hedefleri`, status: "failed", error: error.message });
      throw error;
    }
  }

  verify("Ana sayfa ve SSS sayfası ortak katalog içeriğini gösterir", () => {
    const home = pages.find((page) => page.pathname === "/");
    const faqPage = pages.find((page) => page.pathname === "/sikca-sorulan-sorular");
    const expected = publishedFaqs.map((faq) => ({ question: normalize(faq.question), answer: normalize(faq.answer) }));
    const homePairs = faqPairs(byId(home, "sikca-sorulan-sorular"));
    const pagePairs = faqPairs(one(tags(faqPage, "main"), "SSS main"));
    assert.equal(homePairs.length, 6, "Ana sayfada altı ortak SSS bulunmalı.");
    assert.equal(pagePairs.length, publishedFaqs.length);
    assert.deepEqual(homePairs, expected.slice(0, 6));
    assert.deepEqual(pagePairs, expected);
    return { homepageDetails: homePairs.length, faqPageDetails: pagePairs.length };
  });

  for (const service of publishedServices) {
    verify(`${servicePath(service)}: yayımlanmış hizmetin kapsamı ve ilişkileri`, () => {
      const page = pages.find((item) => item.pathname === servicePath(service));
      assert.equal(page.title, service.seo.title);
      assert.equal(page.description, service.seo.description);
      for (const value of [service.title, service.intro, ...service.scopeItems, ...service.audience, ...service.requiredDocuments, ...service.processSteps.flatMap((step) => [step.title, step.description])]) {
        assert.ok(page.mainText.includes(normalize(value)), `${service.slug}: eksik hizmet içeriği: ${value}`);
      }
      const expectedFaqs = getServiceFaqs(service, asOfDate).map((faq) => ({ question: normalize(faq.question), answer: normalize(faq.answer) }));
      assert.deepEqual(faqPairs(one(tags(page, "main"), "Hizmet main")), expectedFaqs);
      const hrefs = new Set(tags(page, "a").map((node) => node.attrs.href));
      for (const related of getRelatedServices(service, asOfDate)) assert.ok(hrefs.has(servicePath(related)), `${service.slug}: ilgili hizmet bağlantısı eksik.`);
      return { scopeItems: service.scopeItems.length, audience: service.audience.length, steps: service.processSteps.length, faqs: expectedFaqs.length };
    });
  }

  const unavailablePages = await Promise.all([...unpublishedServices.map(servicePath), ...missingPaths].map(loadPath));
  for (const page of unavailablePages) verify(`${page.pathname}: yayımlanmayan veya olmayan rota 404`, () => {
    assert.equal(page.status, 404, `${page.pathname}: gerçek HTTP 404 gerekli.`);
    requireNoindex(page);
  });
}

try {
  await main();
  report.status = "passed";
} catch (error) {
  report.status = "failed";
  report.error = { name: error.name, message: error.message };
  process.exitCode = 1;
} finally {
  report.finishedAt = new Date().toISOString();
  report.checkCount = checks.length;
  report.requestCount = requests.length;
  await mkdir(path.dirname(artifactPath), { recursive: true });
  await writeFile(artifactPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  console.log(JSON.stringify({
    status: report.status,
    checks: checks.length,
    requests: requests.length,
    publishedServices: publishedServices.length,
    artifact: artifactPath,
    ...(report.error ? { error: report.error } : {}),
  }, null, 2));
}
