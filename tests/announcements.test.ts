import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  announcementText,
  createAnnouncementService,
  GIB_ANNOUNCEMENTS_API,
  officialAnnouncementUrl,
  parseGibAnnouncements,
  parseSgkAnnouncements,
} from "../src/lib/data/announcements.ts";

// Narrow excerpts captured from the two official public sources on 30 November 2026.
const gib = JSON.parse(readFileSync(new URL("./fixtures/announcements/gib.json", import.meta.url), "utf8").replace(/^\uFEFF/, ""));
const sgk = readFileSync(new URL("./fixtures/announcements/sgk.html", import.meta.url), "utf8");
const now = new Date("2026-11-30T12:00:00Z");
const cloneGib = () => structuredClone(gib);

test("GİB resmî API kaydından tarih, Türkçe başlık ve resmî detay bağlantısı çıkarılır", () => {
  const parsed = parseGibAnnouncements(gib, now)!;
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].publishedAt, "2026-11-30");
  assert.equal(parsed[0].source, "gib");
  assert.equal(parsed[0].title, "12059 Sayılı Cumhurbaşkanı Kararı Resmi Gazete'de Yayımlandı");
  assert.match(parsed[0].url, /^https:\/\/www\.gib\.gov\.tr\/duyuru-arsivi\/guncel\/19611_/);
});

test("SGK resmî liste kartının görünür tarihi ve HTML entity içeren başlığı okunur", () => {
  const parsed = parseSgkAnnouncements(sgk, now)!;
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].publishedAt, "2026-11-26");
  assert.equal(parsed[0].title, "Türkiye - Almanya Danışma Günleri, Adana, 01-02-03 Aralık 2026");
  assert.equal(parsed[0].source, "sgk");
  assert.match(parsed[0].url, /^https:\/\/www\.sgk\.gov\.tr\/duyuru\/detay\//);
  assert.equal(parsed[1].publishedAt, "2026-11-25");
});

test("GİB'in resmî slug biçimindeki iki nokta ve virgül içeren kayıtlar korunur", () => {
  const input = cloneGib();
  input.resultContainer.content[0].slug = "19590_tahsilat_genel_tebligi_seri:c_sira_no:10";
  input.resultContainer.content[1].slug = "19534_elektronik_tebligat_rehber,_infografik";
  assert.equal(parseGibAnnouncements(input, now)?.length, 2);
  input.resultContainer.content[0].slug = "19590_../../evil";
  input.resultContainer.content[1].slug = "https://evil.example";
  assert.equal(parseGibAnnouncements(input, now), null);
});

test("GİB şema kayması, geçersiz tarih ve yayımlanmamış kayıt güncel duyuru sayılmaz", () => {
  assert.equal(parseGibAnnouncements({}, now), null);
  assert.equal(parseGibAnnouncements({ status: 500, resultContainer: { content: [] } }, now), null);
  assert.deepEqual(parseGibAnnouncements({ status: 200, resultContainer: { content: [] } }, now), []);
  for (const replacement of ["2026-02-30T10:00:00", "2026-12-01T00:00:00", "bad date"]) {
    const input = cloneGib();
    input.resultContainer.content = [input.resultContainer.content[0]];
    input.resultContainer.content[0].startdate = replacement;
    assert.equal(parseGibAnnouncements(input, now), null);
  }
  const input = cloneGib();
  input.resultContainer.content[0].deleted = true;
  input.resultContainer.content[1].status = 1;
  assert.equal(parseGibAnnouncements(input, now), null);
});

test("kaynak dışı, kimlik bilgili ve etkin şema bağlantıları reddedilir", () => {
  const invalid = [
    "javascript:alert(1)", "https://evil.example/duyuru/detay/a",
    "https://www.sgk.gov.tr.evil.example/duyuru/detay/a",
    "https://user:password@www.sgk.gov.tr/duyuru/detay/a",
    "http://www.sgk.gov.tr/duyuru/detay/a", "https://www.sgk.gov.tr:8443/duyuru/detay/a",
    "https://www.sgk.gov.tr/iletisim", "https://www.sgk.gov.tr/duyuru/detay/../../a",
  ];
  for (const value of invalid) assert.equal(officialAnnouncementUrl(value, "sgk"), null, value);
  assert.equal(officialAnnouncementUrl("https://www.sgk.gov.tr/duyuru/detay/a", "gib"), null);
  assert.equal(officialAnnouncementUrl("/duyuru/detay/a", "sgk"), "https://www.sgk.gov.tr/duyuru/detay/a");
});

test("bozuk veya dış kaynağa yönlendiren SGK kartları ve şema kayması reddedilir", () => {
  assert.equal(parseSgkAnnouncements("<html><body>Bakım çalışması</body></html>", now), null);
  assert.equal(parseSgkAnnouncements(sgk.replaceAll('href="/duyuru/detay/', 'href="https://evil.example/duyuru/detay/'), now), null);
  assert.equal(parseSgkAnnouncements(sgk.replaceAll("2026</div>", "2099</div>"), now), null);
  assert.equal(parseSgkAnnouncements("x".repeat(2_000_001), now), null);
});

test("metin arındırma kaynak HTML'ini çalıştırmaz, numeric entity ve Türkçe korunur", () => {
  assert.equal(announcementText('<script>bad()</script><b>G&#x130;B</b> &amp; SGK&#9; Duyuruları'), "GİB & SGK Duyuruları");
  assert.equal(announcementText("&#x110000; &nbsp; &#xD800; Güvenli"), "Güvenli");
});

test("birleşik liste tarihe göre sıralanır ve iki kaynak ayrı durum bildirir", async () => {
  const service = createAnnouncementService({
    now: () => now,
    fetch: async (input) => new Response(String(input).startsWith(GIB_ANNOUNCEMENTS_API) ? JSON.stringify(gib) : sgk),
  });
  const feed = await service();
  assert.deepEqual(feed.items.map((item) => item.publishedAt), ["2026-11-30", "2026-11-27", "2026-11-26", "2026-11-25"]);
  assert.deepEqual(feed.sources.map((source) => source.status), ["available", "available"]);
  assert.deepEqual(feed.sources.map((source) => source.itemCount), [2, 2]);
  assert.equal(feed.refreshAfterSeconds, 300);
});

test("bir kaynak hatası diğer kaynağın gerçek kayıtlarını engellemez", async () => {
  const service = createAnnouncementService({
    now: () => now,
    fetch: async (input) => {
      if (String(input).startsWith(GIB_ANNOUNCEMENTS_API)) throw new Error("Source unavailable");
      return new Response(sgk);
    },
  });
  const feed = await service();
  assert.equal(feed.items.length, 2);
  assert.ok(feed.items.every((item) => item.source === "sgk"));
  assert.equal(feed.sources[0].status, "unavailable");
  assert.equal(feed.sources[0].fetchedAt, null);
  assert.equal(feed.sources[1].status, "available");
});

test("eşzamanlı istekler birleştirilir; beş dakika sonra yeniden veri çekilir", async () => {
  let timestamp = now.getTime();
  let requests = 0;
  const service = createAnnouncementService({
    now: () => new Date(timestamp),
    fetch: async (input, init) => {
      requests++;
      assert.equal(init?.cache, "no-store");
      assert.equal(init?.redirect, "error");
      assert.ok(init?.signal);
      await new Promise((resolve) => setTimeout(resolve, 5));
      return new Response(String(input).startsWith(GIB_ANNOUNCEMENTS_API) ? JSON.stringify(gib) : sgk);
    },
  });
  await Promise.all([service(), service(), service()]);
  assert.equal(requests, 2);
  timestamp += 299_999;
  await service();
  assert.equal(requests, 2);
  timestamp += 1;
  await service();
  assert.equal(requests, 4);
});

test("son başarılı veri hata halinde stale olur; 24 saatten eski kopya gösterilmez", async () => {
  let timestamp = now.getTime();
  let fail = false;
  const service = createAnnouncementService({
    now: () => new Date(timestamp),
    fetch: async (input) => {
      if (fail) return new Response("Unavailable", { status: 503 });
      return new Response(String(input).startsWith(GIB_ANNOUNCEMENTS_API) ? JSON.stringify(gib) : sgk);
    },
  });
  const initial = await service();
  timestamp += 300_000;
  fail = true;
  const stale = await service();
  assert.equal(stale.items.length, 4);
  assert.ok(stale.sources.every((source) => source.status === "stale"));
  assert.equal(stale.sources[0].fetchedAt, initial.sources[0].fetchedAt);
  assert.notEqual(stale.sources[0].checkedAt, stale.sources[0].fetchedAt);
  timestamp += 24 * 60 * 60 * 1000;
  const expired = await service();
  assert.deepEqual(expired.items, []);
  assert.ok(expired.sources.every((source) => source.status === "unavailable"));
});

test("bozuk JSON veya aşırı boyutlu kaynak yanıtı başarısız olarak bildirilir", async () => {
  const service = createAnnouncementService({
    now: () => now,
    fetch: async (input) => String(input).startsWith(GIB_ANNOUNCEMENTS_API)
      ? new Response("not json")
      : new Response("irrelevant", { headers: { "content-length": "2000001" } }),
  });
  const feed = await service();
  assert.deepEqual(feed.items, []);
  assert.ok(feed.sources.every((source) => source.status === "unavailable"));
});
