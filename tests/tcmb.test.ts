import assert from "node:assert/strict";
import test from "node:test";
import { getTcmbBulletin, parseTcmbBulletin } from "../src/lib/data/tcmb.ts";

const now = new Date("2026-11-18T10:00:00Z");
const currency = (code: string, buying = "42.1234", selling = "42.2345") =>
  `<Currency CrossOrder="0" Kod="${code}" CurrencyCode="${code}"><Unit>1</Unit><ForexBuying>${buying}</ForexBuying><ForexSelling>${selling}</ForexSelling><CrossRateUSD/></Currency>`;
const xml = (entries: string, date = "17.11.2026") =>
  `<?xml version="1.0" encoding="UTF-8"?>\r\n<?xml-stylesheet type="text/xsl" href="isokur.xsl"?>\r\n<Tarih_Date Tarih="${date}" Date="11/17/2026" Bulten_No="2026/1" >${entries}</Tarih_Date>`;
const fixture = xml(currency("USD") + currency("EUR", "48.1234", "48.2345") + currency("GBP"));

test("TCMB bülten tarihi ve döviz alış/satış değerleri ayrıştırılır", () => {
  assert.deepEqual(parseTcmbBulletin(fixture, now), {
    date: "2026-11-17",
    rates: [
      { code: "USD", buying: 42.1234, selling: 42.2345 },
      { code: "EUR", buying: 48.1234, selling: 48.2345 },
      { code: "GBP", buying: 42.1234, selling: 42.2345 },
    ],
  });
});

test("hatalı, eksik, yinelenmiş veya geleceğe ait veri gösterilmez", () => {
  for (const invalid of [
    fixture.replace("</Tarih_Date>", ""),
    fixture.replace("</ForexBuying>", "</Wrong>"),
    fixture.replace("42.1234", "—"),
    fixture.replace("<Unit>1</Unit>", "<Unit>100</Unit>"),
    fixture.replace(currency("GBP"), ""),
    fixture.replace("</Tarih_Date>", `${currency("USD")}</Tarih_Date>`),
    xml(currency("USD") + currency("EUR") + currency("GBP"), "30.02.2026"),
    xml(currency("USD") + currency("EUR") + currency("GBP"), "19.11.2026"),
    `<!DOCTYPE x [<!ENTITY x SYSTEM "file:///etc/passwd">]>${fixture}`,
  ]) assert.equal(parseTcmbBulletin(invalid, now), null);
});

test("kaynak HTTP hatası veya bağlantı hatası açık boş duruma döner", async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async () => new Response(null, { status: 503 });
    assert.equal(await getTcmbBulletin(), null);
    globalThis.fetch = async () => { throw new Error("timeout"); };
    assert.equal(await getTcmbBulletin(), null);
  } finally {
    globalThis.fetch = original;
  }
});
