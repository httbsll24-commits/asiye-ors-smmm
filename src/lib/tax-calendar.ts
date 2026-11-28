export const GIB_CALENDAR_URL = "https://gib.gov.tr/vergi-takvimi";
const API_URL = "https://gib.gov.tr/api/gibportal/vergiTakvimi/specification/listAll";
const PAGE_SIZE = 1000;
const MAX_PAGES = 5;

export type TaxEvent = Readonly<{
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  period: string;
  subject: string;
  taxType: string;
}>;

export type CalendarResult =
  | Readonly<{ status: "available"; events: TaxEvent[]; fetchedAt: string; incomplete: boolean; missingMonths?: readonly string[] }>
  | Readonly<{ status: "unavailable" }>;

/** GİB date values are calendar dates, not instants in the server time zone. */
export function parseCalendarDate(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:?\d{2})?)?$/.exec(value);
  if (!match) return null;
  const date = `${match[1]}-${match[2]}-${match[3]}`;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === date ? date : null;
}

function textField(value: unknown, limit: number): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

export function parseTaxEvents(input: unknown): { events: TaxEvent[]; incomplete: boolean } | null {
  if (!Array.isArray(input)) return null;
  const events: TaxEvent[] = [];
  const ids = new Set<number>();
  let incomplete = false;
  for (const item of input) {
    if (!item || typeof item !== "object") { incomplete = true; continue; }
    const row = item as Record<string, unknown>;
    const id = row.id;
    const title = textField(row.title, 500);
    const startDate = parseCalendarDate(row.startdate);
    const endDate = parseCalendarDate(row.stopdate);
    if (!Number.isSafeInteger(id) || typeof id !== "number" || id <= 0 || ids.has(id) || !title || !startDate || !endDate || startDate > endDate) {
      incomplete = true;
      continue;
    }
    ids.add(id);
    events.push({ id, title, startDate, endDate,
      description: textField(row.description, 3000), period: textField(row.periodDescription, 500),
      subject: textField(row.subject, 500), taxType: textField(row.taxType, 500) });
  }
  if (input.length > 0 && events.length === 0) return null;
  return { events: events.sort((a, b) => a.endDate.localeCompare(b.endDate) || a.id - b.id), incomplete };
}

export function istanbulToday(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function filterTaxEvents(events: readonly TaxEvent[], month: string, query: string, today: string): TaxEvent[] {
  if (parseCalendarDate(today) !== today) return [];
  const normalizedQuery = query.trim().toLocaleLowerCase("tr-TR");
  const expandedQuery = normalizedQuery === "kdv" ? "katma değer vergisi" : normalizedQuery;
  return events.filter((event) => parseCalendarDate(event.endDate) === event.endDate &&
    (!month || event.endDate.startsWith(month)) && event.endDate >= today &&
    (!normalizedQuery || [normalizedQuery, expandedQuery].some((term) => `${event.title} ${event.description} ${event.subject} ${event.taxType} ${event.period}`.toLocaleLowerCase("tr-TR").includes(term))));
}

export type TaxEventTiming = Readonly<{
  status: "past" | "today" | "upcoming" | "future";
  daysRemaining: number;
  label: string;
}>;

/** Compare calendar days at UTC midnight, independently of host time zone or DST. */
export function getTaxEventTiming(endDate: string, today: string): TaxEventTiming {
  if (parseCalendarDate(endDate) !== endDate || parseCalendarDate(today) !== today) {
    throw new RangeError("Geçerli YYYY-MM-DD takvim tarihleri gereklidir.");
  }
  const deadlineUtc = new Date(`${endDate}T00:00:00Z`).valueOf();
  const todayUtc = new Date(`${today}T00:00:00Z`).valueOf();
  const daysRemaining = (deadlineUtc - todayUtc) / 86_400_000;
  if (daysRemaining < 0) return { status: "past", daysRemaining, label: "Süresi geçti" };
  if (daysRemaining === 0) return { status: "today", daysRemaining, label: "Son gün" };
  if (daysRemaining <= 7) return { status: "upcoming", daysRemaining, label: "Yaklaşan" };
  return { status: "future", daysRemaining, label: "İleri tarih" };
}

export function validCalendarMonth(value: unknown): value is string {
  return typeof value === "string" && /^(?:19\d\d|20\d\d|2100)-(?:0[1-9]|1[0-2])$/.test(value);
}

export function getTaxCalendarMonths(today: string): readonly string[] {
  if (parseCalendarDate(today) !== today) {
    throw new RangeError("Geçerli YYYY-MM-DD takvim tarihi gereklidir.");
  }
  const [year, month] = today.slice(0, 7).split("-").map(Number);
  return [0, 1, 2].map((offset) => {
    const monthIndex = year * 12 + month - 1 + offset;
    return `${String(Math.floor(monthIndex / 12)).padStart(4, "0")}-${String(monthIndex % 12 + 1).padStart(2, "0")}`;
  });
}

export async function getTaxCalendar(month = istanbulToday().slice(0, 7)): Promise<CalendarResult> {
  try {
    if (!validCalendarMonth(month)) return { status: "unavailable" };
    const monthStart = new Date(`${month}-01T00:00:00Z`);
    const previousDay = new Date(monthStart.valueOf() - 1000).toISOString().slice(0, 19);
    const nextMonth = new Date(Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth() + 1, 1)).toISOString().slice(0, 19);
    const body = { globalOperator: "AND", searchRequestListDTOS: [
      { column: "startdate", value: nextMonth, joinTable: "subject", operation: "LESS_THAN", formatDate: true, formatBoolean: false },
      { column: "stopdate", value: previousDay, joinTable: "subject", operation: "GREATER_THAN", formatDate: true, formatBoolean: false },
    ] };
    const rows: unknown[] = [];
    let capped = false;
    for (let page = 0; page < MAX_PAGES; page += 1) {
      const params = new URLSearchParams({ page: String(page), size: String(PAGE_SIZE), sortFieldName: "stopdate", sortType: "ASC" });
      const response = await fetch(`${API_URL}?${params}`, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        cache: "no-store", signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) return { status: "unavailable" };
      const data: unknown = await response.json();
      if (!data || typeof data !== "object") return { status: "unavailable" };
      const container = (data as Record<string, unknown>).resultContainer;
      const pageRows = Array.isArray(container) ? container :
        container && typeof container === "object" && Array.isArray((container as Record<string, unknown>).content) ? (container as { content: unknown[] }).content : null;
      if (!pageRows) return { status: "unavailable" };
      rows.push(...pageRows);
      if (pageRows.length < PAGE_SIZE) break;
      if (page === MAX_PAGES - 1) capped = true;
    }
    const parsed = parseTaxEvents(rows);
    if (!parsed) return { status: "unavailable" };
    return { status: "available", events: parsed.events, incomplete: parsed.incomplete || capped, fetchedAt: new Date().toISOString() };
  } catch {
    return { status: "unavailable" };
  }
}

/** Fetch a bounded month window without changing the underlying GİB provider. */
export async function getTaxCalendarWindow(months: readonly string[]): Promise<CalendarResult> {
  const uniqueMonths = [...new Set(months)];
  if (!uniqueMonths.length || uniqueMonths.length > 3 || !uniqueMonths.every(validCalendarMonth)) {
    return { status: "unavailable" };
  }

  const results = await Promise.all(uniqueMonths.map((month) => getTaxCalendar(month)));
  const available = results.filter((result): result is Extract<CalendarResult, { status: "available" }> => result.status === "available");
  if (!available.length) return { status: "unavailable" };

  const missingMonths = uniqueMonths.filter((_month, index) => results[index].status === "unavailable");
  const allowedMonths = new Set(uniqueMonths);
  const byId = new Map<number, TaxEvent>();
  // If overlapping responses differ, the most recently fetched copy wins.
  for (const result of available.toSorted((left, right) => left.fetchedAt.localeCompare(right.fetchedAt))) {
    for (const event of result.events) {
      if (allowedMonths.has(event.endDate.slice(0, 7))) byId.set(event.id, event);
    }
  }
  const fetchedAt = available.reduce((latest, result) => result.fetchedAt > latest ? result.fetchedAt : latest, available[0].fetchedAt);
  return {
    status: "available",
    events: [...byId.values()].sort((left, right) => left.endDate.localeCompare(right.endDate) || left.id - right.id),
    fetchedAt,
    incomplete: available.length !== uniqueMonths.length || available.some((result) => result.incomplete),
    ...(missingMonths.length ? { missingMonths } : {}),
  };
}
