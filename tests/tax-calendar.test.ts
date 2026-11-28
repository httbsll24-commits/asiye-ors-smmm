import test from "node:test";
import assert from "node:assert/strict";
import { filterTaxEvents, getTaxCalendar, getTaxCalendarMonths, getTaxCalendarWindow, getTaxEventTiming, istanbulToday, parseCalendarDate, parseTaxEvents, validCalendarMonth, type TaxEvent } from "../src/lib/tax-calendar.ts";

const sample = { id: 42, title: " Katma Değer Vergisi ", description: "Dönem beyanı", startdate: "2026-11-01T00:00:00", stopdate: "2026-11-30T00:00:00", periodDescription: "Ekim 2026", taxType: "KDV", subject: "Beyan ve Ödeme" };

test("GİB tarihleri takvim günü olarak doğrulanır ve saat diliminden etkilenmez", () => {
  assert.equal(parseCalendarDate("2026-11-30T00:00:00"), "2026-11-30");
  assert.equal(parseCalendarDate("2026-02-30T00:00:00"), null);
  assert.equal(parseCalendarDate("not-a-date"), null);
  assert.equal(istanbulToday(new Date("2026-11-17T22:00:00Z")), "2026-11-18");
  assert.equal(validCalendarMonth("2026-13"), false);
});

test("Hatalı kayıtlar atılır, eksik veri uyarılır; filtre tarih ve Türkçe aramayı uygular", () => {
  const parsed = parseTaxEvents([sample, { ...sample, id: 43, stopdate: "2026-02-30" }]);
  assert.ok(parsed);
  assert.equal(parsed.incomplete, true);
  assert.equal(parsed.events.length, 1);
  assert.equal(filterTaxEvents(parsed.events, "2026-11", "değer", "2026-11-18").length, 1);
  assert.equal(filterTaxEvents([{ ...parsed.events[0], taxType: "Katma Değer Vergisi" }], "2026-11", "KDV", "2026-11-18").length, 1);
  assert.equal(filterTaxEvents(parsed.events, "2026-12", "", "2026-11-18").length, 0);
  assert.equal(filterTaxEvents(parsed.events, "2026-11", "", "2026-12-01").length, 0);
  assert.equal(parseTaxEvents([{}]), null);
});

function eventWithDeadline(id: number, endDate: string): TaxEvent {
  return {
    id,
    title: `Örnek takvim kaydı ${id}`,
    description: "Yalnız tarih filtresi test verisi",
    startDate: "2026-11-01",
    endDate,
    period: "",
    subject: "",
    taxType: "",
  };
}

test("süresi geçmiş kayıtlar her durumda gizlenir; bugün ve gelecek kalır", () => {
  const events = [
    eventWithDeadline(1, "2026-11-18"),
    eventWithDeadline(2, "2026-11-19"),
    eventWithDeadline(3, "2026-11-20"),
  ];
  assert.deepEqual(filterTaxEvents(events, "2026-11", "", "2026-11-19").map((event) => event.id), [2, 3]);
  // A legacy JavaScript caller cannot restore the removed includePast bypass.
  const legacyCall = Reflect.apply(filterTaxEvents, undefined, [events, "2026-11", "", "2026-11-19", true]);
  assert.deepEqual(legacyCall.map((event: TaxEvent) => event.id), [2, 3]);
  assert.deepEqual(filterTaxEvents(events, "2026-11", "", "2026-12-01"), []);
});

test("boş ay bugün ve sonraki ay/yıl kayıtlarını birlikte kapsar", () => {
  const events = [
    eventWithDeadline(1, "2026-11-18"),
    eventWithDeadline(2, "2026-11-19"),
    eventWithDeadline(3, "2026-12-01"),
    eventWithDeadline(4, "2027-01-04"),
  ];
  assert.deepEqual(filterTaxEvents(events, "", "", "2026-11-19").map((event) => event.id), [2, 3, 4]);
  assert.deepEqual(filterTaxEvents(events, "2026-12", "", "2026-11-19").map((event) => event.id), [3]);
  assert.deepEqual(filterTaxEvents(events, "", "KAYDI 4", "2026-11-19").map((event) => event.id), [4]);
});

test("dün, bugün ve yedi günlük yaklaşan aralığı doğru etiketlenir", () => {
  assert.deepEqual(getTaxEventTiming("2026-11-18", "2026-11-19"), { status: "past", daysRemaining: -1, label: "Süresi geçti" });
  assert.deepEqual(getTaxEventTiming("2026-11-19", "2026-11-19"), { status: "today", daysRemaining: 0, label: "Son gün" });
  assert.deepEqual(getTaxEventTiming("2026-11-20", "2026-11-19"), { status: "upcoming", daysRemaining: 1, label: "Yaklaşan" });
  assert.deepEqual(getTaxEventTiming("2026-11-26", "2026-11-19"), { status: "upcoming", daysRemaining: 7, label: "Yaklaşan" });
  assert.deepEqual(getTaxEventTiming("2026-11-27", "2026-11-19"), { status: "future", daysRemaining: 8, label: "İleri tarih" });
});

test("ay/yıl geçişleri ve artık yıl günleri takvim farkıyla hesaplanır", () => {
  assert.equal(getTaxEventTiming("2026-12-01", "2026-11-30").daysRemaining, 1);
  assert.equal(getTaxEventTiming("2027-01-01", "2026-12-31").daysRemaining, 1);
  assert.equal(getTaxEventTiming("2024-03-01", "2024-02-28").daysRemaining, 2);
  assert.equal(getTaxEventTiming("2023-03-01", "2023-02-28").daysRemaining, 1);
  assert.equal(getTaxEventTiming("2000-03-01", "2000-02-28").daysRemaining, 2);
  assert.equal(getTaxEventTiming("2100-03-01", "2100-02-28").daysRemaining, 1);
  assert.deepEqual(getTaxEventTiming("2024-03-07", "2024-02-29"), { status: "upcoming", daysRemaining: 7, label: "Yaklaşan" });
});

test("İstanbul gün sınırı ve farklı saat dilimi gösterimleri sonucu değiştirmez", () => {
  assert.equal(istanbulToday(new Date("2026-11-18T20:59:59Z")), "2026-11-18");
  const sameInstant = [
    new Date("2026-11-18T21:00:00Z"),
    new Date("2026-11-19T00:00:00+03:00"),
    new Date("2026-11-18T13:00:00-08:00"),
  ];
  for (const instant of sameInstant) {
    const today = istanbulToday(instant);
    assert.equal(today, "2026-11-19");
    assert.equal(getTaxEventTiming("2026-11-20", today).daysRemaining, 1);
  }
  // DST transition dates still span one UTC calendar day, not 23 or 25 hours.
  assert.equal(getTaxEventTiming("2026-03-09", "2026-03-08").daysRemaining, 1);
  assert.equal(getTaxEventTiming("2026-10-26", "2026-10-25").daysRemaining, 1);
});

test("geçersiz veya saatli tarih günlük zamanlamaya alınmaz", () => {
  for (const invalid of ["2026-02-29", "2026-11-31", "2026-13-01", "2026-11-19T00:00:00Z", "tarih-yok"]) {
    assert.throws(() => getTaxEventTiming(invalid, "2026-11-19"), RangeError);
    assert.throws(() => getTaxEventTiming("2026-11-19", invalid), RangeError);
  }
  assert.deepEqual(filterTaxEvents([eventWithDeadline(1, "2026-99-99")], "", "", "2026-11-19"), []);
  assert.deepEqual(filterTaxEvents([eventWithDeadline(1, "2026-11-20")], "", "", "2026-11-31"), []);
});

test("GİB isteği ay sınırlarıyla yapılır ve sunucu hatasında güvenli boş duruma geçer", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async (_url, init) => {
      const body = JSON.parse(String(init?.body));
      assert.equal(body.searchRequestListDTOS[0].value, "2026-12-01T00:00:00");
      assert.equal(body.searchRequestListDTOS[1].value, "2026-10-31T23:59:59");
      return new Response(JSON.stringify({ resultContainer: [sample] }), { status: 200 });
    };
    const good = await getTaxCalendar("2026-11");
    assert.equal(good.status, "available");
    if (good.status === "available") assert.equal(good.events[0].title, "Katma Değer Vergisi");
    globalThis.fetch = async () => { throw new Error("network down"); };
    assert.deepEqual(await getTaxCalendar("2026-11"), { status: "unavailable" });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("üç aylık ufuk ay sonu, yıl geçişi ve artık yılda doğru üretilir", () => {
  assert.deepEqual(getTaxCalendarMonths("2026-11-30"), ["2026-11", "2026-12", "2027-01"]);
  assert.deepEqual(getTaxCalendarMonths("2026-12-31"), ["2026-12", "2027-01", "2027-02"]);
  assert.deepEqual(getTaxCalendarMonths("2024-02-29"), ["2024-02", "2024-03", "2024-04"]);
  assert.throws(() => getTaxCalendarMonths("2026-02-29"), RangeError);
});

test("aylık örtüşmeler kimlikle tekilleşir; ufuk dışı bitişler çıkartılır ve tarihe göre sıralanır", async () => {
  const originalFetch = globalThis.fetch;
  const requestedBoundaries: string[] = [];
  const row = (id: number, stopdate: string) => ({ ...sample, id, startdate: "2026-11-01", stopdate });
  try {
    globalThis.fetch = async (_url, init) => {
      const body = JSON.parse(String(init?.body));
      const boundary = body.searchRequestListDTOS[0].value as string;
      requestedBoundaries.push(boundary);
      const rows = boundary === "2026-12-01T00:00:00"
        ? [row(1, "2026-11-30"), row(2, "2026-12-05"), row(4, "2027-02-01")]
        : boundary === "2027-01-01T00:00:00"
          ? [row(2, "2026-12-05"), row(5, "2026-12-05"), row(4, "2027-02-01")]
          : [row(3, "2027-01-07"), row(4, "2027-02-01")];
      return new Response(JSON.stringify({ resultContainer: rows }), { status: 200 });
    };
    const before = Date.now();
    const result = await getTaxCalendarWindow(["2027-01", "2026-11", "2026-12", "2026-11"]);
    assert.equal(result.status, "available");
    assert.equal(requestedBoundaries.length, 3);
    if (result.status === "available") {
      assert.deepEqual(result.events.map((event) => event.id), [1, 2, 5, 3]);
      assert.equal(result.incomplete, false);
      assert.ok(Date.parse(result.fetchedAt) >= before && Date.parse(result.fetchedAt) <= Date.now());
      assert.equal(result.events.some((event) => event.endDate.startsWith("2027-02")), false);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("kısmi ay başarısı eksik veri uyarısıyla korunur; tüm hata unavailable olur", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async (_url, init) => {
      const body = JSON.parse(String(init?.body));
      const boundary = body.searchRequestListDTOS[0].value;
      if (boundary === "2027-01-01T00:00:00") return new Response("unavailable", { status: 503 });
      const rows = boundary === "2026-12-01T00:00:00"
        ? []
        : [{ ...sample, id: 7, stopdate: "2027-01-07" }];
      return new Response(JSON.stringify({ resultContainer: rows }), { status: 200 });
    };
    const partial = await getTaxCalendarWindow(["2026-11", "2026-12", "2027-01"]);
    assert.equal(partial.status, "available");
    if (partial.status === "available") {
      assert.deepEqual(partial.events.map((event) => event.id), [7]);
      assert.equal(partial.incomplete, true);
      assert.deepEqual(partial.missingMonths, ["2026-12"]);
    }
    globalThis.fetch = async () => { throw new Error("network down"); };
    assert.deepEqual(await getTaxCalendarWindow(["2026-11", "2026-12"]), { status: "unavailable" });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("başarılı boş aylar geçerlidir; sağlayıcı eksikliği uyarısı birleşik sonuca taşınır", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async () => new Response(JSON.stringify({ resultContainer: [] }), { status: 200 });
    const empty = await getTaxCalendarWindow(["2026-11", "2026-12"]);
    assert.equal(empty.status, "available");
    if (empty.status === "available") {
      assert.deepEqual(empty.events, []);
      assert.equal(empty.incomplete, false);
      assert.equal(empty.missingMonths, undefined);
    }
    globalThis.fetch = async () => new Response(JSON.stringify({ resultContainer: [sample, {}] }), { status: 200 });
    const incomplete = await getTaxCalendarWindow(["2026-11"]);
    assert.equal(incomplete.status, "available");
    if (incomplete.status === "available") assert.equal(incomplete.incomplete, true);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("geçersiz veya üçten geniş ay penceresi dış istek yapmadan reddedilir", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  try {
    globalThis.fetch = async () => {
      calls++;
      return new Response(JSON.stringify({ resultContainer: [] }), { status: 200 });
    };
    for (const months of [[], ["2026-13"], ["2026-11", "tarih-yok"], ["2026-11", "2026-12", "2027-01", "2027-02"]]) {
      assert.deepEqual(await getTaxCalendarWindow(months), { status: "unavailable" });
    }
    assert.equal(calls, 0);
    assert.equal((await getTaxCalendarWindow(["2026-11", "2026-11", "2026-11", "2026-11"])).status, "available");
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
