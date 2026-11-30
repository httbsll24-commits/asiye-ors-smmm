import assert from "node:assert/strict";
import test from "node:test";
import { markAnnouncementTransportFailure, retainLastAnnouncements } from "../src/lib/data/announcement-display.ts";
import { announcementSources, type AnnouncementFeed } from "../src/lib/data/announcements-shared.ts";

function sampleFeed(): AnnouncementFeed {
  return {
    items: [
      { id: "gib-test", source: "gib", title: "Test duyurusu", publishedAt: "2026-11-30", url: "https://www.gib.gov.tr/duyuru-arsivi/guncel/test" },
      { id: "sgk-test", source: "sgk", title: "Test duyurusu", publishedAt: "2026-11-29", url: "https://www.sgk.gov.tr/duyuru/detay/test" },
    ],
    sources: announcementSources.map((source) => ({ ...source, status: "available", fetchedAt: "2026-11-30T08:00:00.000Z", checkedAt: "2026-11-30T08:00:00.000Z", itemCount: 1 })),
    checkedAt: "2026-11-30T08:00:00.000Z",
    refreshAfterSeconds: 300,
  };
}

test("soğuk sunucuda tek kaynak kaybolursa son kayıtlar tarihleri korunarak eski olarak sunulur", () => {
  const previous = sampleFeed();
  const incoming: AnnouncementFeed = {
    ...previous,
    items: previous.items.filter((item) => item.source === "sgk"),
    checkedAt: "2026-11-30T08:05:00.000Z",
    sources: previous.sources.map((source) => source.id === "gib" ? {
      ...source, status: "unavailable", fetchedAt: null, checkedAt: "2026-11-30T08:05:00.000Z", itemCount: 0,
    } : source),
  };
  const result = retainLastAnnouncements(previous, incoming);
  assert.equal(result.items.length, 2);
  assert.equal(result.sources[0].status, "stale");
  assert.equal(result.sources[0].fetchedAt, previous.sources[0].fetchedAt);
  assert.equal(result.sources[0].checkedAt, incoming.checkedAt);
  assert.equal(result.sources[0].itemCount, 1);
  assert.deepEqual(result.items, previous.items);
  assert.equal(incoming.items.length, 1);
});

test("başarılı güncelleme eski kaydı kaldırır ve yeni listeyi olduğu gibi kullanır", () => {
  const previous = sampleFeed();
  const incoming = { ...previous, items: [previous.items[1]] };
  assert.equal(retainLastAnnouncements(previous, incoming), incoming);
});

test("önceki kaydı olmayan kaynak için veri veya başarılı tarih üretilmez", () => {
  const previous = sampleFeed();
  const empty: AnnouncementFeed = {
    ...previous, items: [], sources: previous.sources.map((source) => ({ ...source, status: "unavailable", fetchedAt: null, itemCount: 0 })),
  };
  assert.equal(retainLastAnnouncements(empty, empty), empty);
});

test("sunucunun tarihli eski snapshot'ı tarayıcının kopyasıyla değiştirilmez", () => {
  const previous = sampleFeed();
  const incoming: AnnouncementFeed = {
    ...previous, sources: previous.sources.map((source) => ({ ...source, status: "stale" })),
  };
  assert.equal(retainLastAnnouncements(previous, incoming), incoming);
});

test("24 saati aşan tarayıcı kopyası erişilemeyen kaynağın yerine getirilmez", () => {
  const previous = sampleFeed();
  const incoming: AnnouncementFeed = {
    ...previous, checkedAt: "2026-12-01T08:00:01.000Z", items: [],
    sources: previous.sources.map((source) => ({ ...source, status: "unavailable", fetchedAt: null, itemCount: 0 })),
  };
  assert.equal(retainLastAnnouncements(previous, incoming), incoming);
});

test("API'nin daha eski sıcak önbelleği daha yeni sunucu HTML kayıtlarını geriye götürmez", () => {
  const previous = sampleFeed();
  const incoming: AnnouncementFeed = {
    ...previous, items: [], checkedAt: "2026-11-30T08:01:00.000Z",
    sources: previous.sources.map((source) => ({ ...source, fetchedAt: "2026-11-30T07:58:00.000Z", checkedAt: "2026-11-30T07:58:00.000Z", itemCount: 0 })),
  };
  const result = retainLastAnnouncements(previous, incoming);
  assert.deepEqual(result.items, previous.items);
  assert.deepEqual(result.sources, previous.sources);
});

test("daha eski API snapshot'ı sonradan kaynak hatası içeriyorsa yeni kayıtlar eski olarak işaretlenir", () => {
  const previous = sampleFeed();
  const incoming: AnnouncementFeed = {
    ...previous, checkedAt: "2026-11-30T08:01:00.000Z",
    sources: previous.sources.map((source) => ({ ...source, status: "stale", fetchedAt: "2026-11-30T07:58:00.000Z", checkedAt: "2026-11-30T08:01:00.000Z" })),
  };
  const result = retainLastAnnouncements(previous, incoming);
  assert.deepEqual(result.items, previous.items);
  assert.ok(result.sources.every((source) => source.status === "stale"));
  assert.equal(result.sources[0].fetchedAt, previous.sources[0].fetchedAt);
});

test("API bağlantı hatası son başarılı zamanı veya gerçek kaynak kontrol zamanını yenilemez", () => {
  const previous = sampleFeed();
  const result = markAnnouncementTransportFailure(previous, Date.parse("2026-11-30T08:05:00.000Z"));
  assert.deepEqual(result.items, previous.items);
  assert.ok(result.sources.every((source) => source.status === "stale"));
  assert.equal(result.checkedAt, previous.checkedAt);
  assert.equal(result.sources[0].checkedAt, previous.sources[0].checkedAt);
  assert.equal(result.sources[0].fetchedAt, previous.sources[0].fetchedAt);
});

test("API bağlantısı tamamen kesilse de 24 saati geçen eski kartlar kaldırılır", () => {
  const previous = sampleFeed();
  const result = markAnnouncementTransportFailure(previous, Date.parse("2026-12-01T08:00:01.000Z"));
  assert.deepEqual(result.items, []);
  assert.ok(result.sources.every((source) => source.status === "unavailable" && source.itemCount === 0));
  assert.equal(result.sources[0].fetchedAt, previous.sources[0].fetchedAt);
});
