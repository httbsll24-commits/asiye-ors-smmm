/** TCMB's latest published indicative bulletin, not a real-time market quote. */
export const TCMB_URL = "https://www.tcmb.gov.tr/kurlar/today.xml";
export const currencyCodes = ["USD", "EUR", "GBP"] as const;
export type CurrencyCode = (typeof currencyCodes)[number];

export type CurrencyBulletin = Readonly<{
  date: string;
  rates: readonly Readonly<{ code: CurrencyCode; buying: number; selling: number }>[];
}>;

/** Validate the document structure before extracting the narrow TCMB fields we use. */
function isWellFormedDocument(xml: string): boolean {
  if (xml.length > 250_000 || /<!DOCTYPE|<!ENTITY/i.test(xml)) return false;
  const text = xml.replace(/^\uFEFF/, "").replace(/^\s*<\?xml\s[^?]*\?>/, "").replace(/^\s*<\?xml-stylesheet\s[^?]*\?>/, "").replace(/<!--[\s\S]*?-->/g, "");
  const stack: string[] = [];
  let rootCount = 0;
  let offset = 0;
  const tags = /<([^<>]+)>/g;
  for (const match of text.matchAll(tags)) {
    const between = text.slice(offset, match.index);
    if (/[<>]/.test(between) || (!stack.length && between.trim())) return false;
    const tag = match[1].trim();
    if (tag.startsWith("/")) {
      if (!/^\/[A-Za-z_][\w.:-]*$/.test(tag) || stack.pop() !== tag.slice(1)) return false;
    } else {
      const parsed = /^([A-Za-z_][\w.:-]*)(?:\s+[^<>]*?)?\s*(\/?)$/.exec(tag);
      if (!parsed) return false;
      if (!stack.length) {
        rootCount++;
        if (parsed[1] !== "Tarih_Date") return false;
      }
      if (!parsed[2]) stack.push(parsed[1]);
    }
    offset = match.index! + match[0].length;
  }
  return rootCount === 1 && !stack.length && !text.slice(offset).trim();
}

function readNumber(body: string, element: string): number | null {
  const matches = [...body.matchAll(new RegExp(`<${element}>\\s*([0-9]+(?:\\.[0-9]+)?)\\s*</${element}>`, "g"))];
  if (matches.length !== 1) return null;
  const value = Number(matches[0][1]);
  return Number.isFinite(value) && value > 0 ? value : null;
}

/** Returns null on incomplete, ambiguous or malformed input; never invents a rate. */
export function parseTcmbBulletin(xml: string, today = new Date()): CurrencyBulletin | null {
  if (!isWellFormedDocument(xml)) return null;
  const root = /^\uFEFF?\s*(?:<\?xml\s[^?]*\?>\s*)?(?:<\?xml-stylesheet\s[^?]*\?>\s*)?<Tarih_Date\b([^>]*)>/.exec(xml);
  const date = root?.[1].match(/(?:^|\s)Tarih="(\d{2})\.(\d{2})\.(\d{4})"(?:\s|$)/);
  if (!date) return null;
  const [, day, month, year] = date;
  const dateIso = `${year}-${month}-${day}`;
  const parsedDate = new Date(`${dateIso}T00:00:00Z`);
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== dateIso) return null;
  const istanbulToday = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).format(today);
  if (dateIso > istanbulToday) return null;

  const blocks = [...xml.matchAll(/<Currency\b([^>]*)>([\s\S]*?)<\/Currency>/g)];
  const rates = [];
  for (const code of currencyCodes) {
    const selected = blocks.filter((block) => new RegExp(`(?:^|\\s)CurrencyCode="${code}"(?:\\s|$)`).test(block[1]));
    if (selected.length !== 1 || readNumber(selected[0][2], "Unit") !== 1) return null;
    const buying = readNumber(selected[0][2], "ForexBuying");
    const selling = readNumber(selected[0][2], "ForexSelling");
    if (buying === null || selling === null) return null;
    rates.push({ code, buying, selling });
  }
  return { date: dateIso, rates };
}

export async function getTcmbBulletin(): Promise<CurrencyBulletin | null> {
  try {
    const response = await fetch(TCMB_URL, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return null;
    return parseTcmbBulletin(await response.text());
  } catch {
    return null;
  }
}
