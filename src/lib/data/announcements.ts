import {
  ANNOUNCEMENT_REFRESH_SECONDS,
  announcementSources,
  type Announcement,
  type AnnouncementFeed,
  type AnnouncementSource,
  type AnnouncementSourceStatus,
} from "./announcements-shared.ts";

/** Public endpoint used by GİB's own current-announcements tab (type 0). */
export const GIB_ANNOUNCEMENTS_API = "https://gib.gov.tr/api/gibportal/duyuru/listPublish?preview=false&page=0&size=20&sortFieldName=startdate&sortType=DESC";
export const SGK_ANNOUNCEMENTS_URL = "https://www.sgk.gov.tr/duyuru";

const MAX_RESPONSE_BYTES = 2_000_000;
const MAX_SOURCE_ITEMS = 40;
const CACHE_MS = ANNOUNCEMENT_REFRESH_SECONDS * 1000;
const RETRY_MS = 60_000;
const MAX_STALE_MS = 24 * 60 * 60 * 1000;

const entities: Readonly<Record<string, string>> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…",
  ccedil: "ç", Ccedil: "Ç", ouml: "ö", Ouml: "Ö", uuml: "ü", Uuml: "Ü",
};

/** Text only; source markup is never returned to the visitor. */
export function announcementText(value: string): string {
  return value
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
      if (!code.startsWith("#")) return entities[code] ?? entity;
      const number = /^#x/i.test(code) ? Number.parseInt(code.slice(2), 16) : Number(code.slice(1));
      return number > 0 && number <= 0x10ffff && !(number >= 0xd800 && number <= 0xdfff)
        ? String.fromCodePoint(number)
        : " ";
    })
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

function todayIso(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
}

function dateIso(value: string, now: Date): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value && value <= todayIso(now)
    ? value : null;
}

export function officialAnnouncementUrl(value: string, source: AnnouncementSource): string | null {
  try {
    // Relative paths are allowed; protocol-relative links still undergo host checks.
    const url = new URL(announcementText(value), source === "gib" ? "https://www.gib.gov.tr" : "https://www.sgk.gov.tr");
    const allowedHosts = source === "gib" ? ["www.gib.gov.tr", "gib.gov.tr", "cdn.gib.gov.tr"] : ["www.sgk.gov.tr", "sgk.gov.tr"];
    if (url.protocol !== "https:" || url.username || url.password || url.port || !allowedHosts.includes(url.hostname)) return null;
    if (source === "sgk" && !/^\/duyuru\/detay\/[^/]+$/i.test(url.pathname)) return null;
    if (source === "gib" && !/^\/duyuru-arsivi\/(?:guncel|gib-duyurulari|mevzuat|sistem-uygulama|sinav-kariyer|diger)\/[^/]+$/.test(url.pathname)) return null;
    url.hash = "";
    return url.href;
  } catch {
    return null;
  }
}

function sortedUnique(items: readonly Announcement[]): Announcement[] {
  const unique = new Map<string, Announcement>();
  for (const item of items) if (!unique.has(item.url)) unique.set(item.url, item);
  return [...unique.values()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));
}

/** Null signals schema drift/malformed data; an explicitly empty source is []. */
export function parseGibAnnouncements(value: unknown, now = new Date()): readonly Announcement[] | null {
  const payload = record(value);
  const container = record(payload?.resultContainer);
  if (payload?.status !== 200 || !Array.isArray(container?.content) || container.content.length > 1000) return null;
  const items: Announcement[] = [];
  for (const entry of container.content) {
    const row = record(entry);
    if (!row || row.deleted === true || row.status !== 2 || typeof row.title !== "string" || typeof row.slug !== "string" || typeof row.startdate !== "string") continue;
    // GİB's own slugs include punctuation such as “seri:c” and “rehber,”.
    // Keep one safe path segment instead of silently dropping those records.
    if (!/^\d+_[\p{L}\p{N}_:,.'()-]+$/u.test(row.slug) || row.slug.length > 700) continue;
    const publishedAt = dateIso(row.startdate.slice(0, 10), now);
    const title = announcementText(row.title);
    const url = officialAnnouncementUrl(`/duyuru-arsivi/guncel/${row.slug}`, "gib");
    if (!publishedAt || title.length < 5 || title.length > 1000 || !url) continue;
    items.push({ id: `gib:${row.slug}`, source: "gib", title, url, publishedAt });
  }
  return container.content.length && !items.length ? null : sortedUnique(items).slice(0, MAX_SOURCE_ITEMS);
}

const turkishMonths = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];

function classText(html: string, className: string): string | null {
  const pattern = new RegExp(`<div\\b[^>]*\\bclass\\s*=\\s*["'][^"']*\\b${className}\\b[^"']*["'][^>]*>([\\s\\S]*?)<\\/div\\s*>`, "i");
  const match = pattern.exec(html);
  return match ? announcementText(match[1]) : null;
}

export function parseSgkAnnouncements(html: string, now = new Date()): readonly Announcement[] | null {
  if (html.length > MAX_RESPONSE_BYTES || !/<html\b/i.test(html)) return null;
  const items: Announcement[] = [];
  // Only the source's announcement-card anchors are read; unrelated page links are ignored.
  for (const anchor of html.matchAll(/<a\b([^>]+)>([\s\S]*?)<\/a\s*>/gi)) {
    const attributes = anchor[1];
    const className = /\bclass\s*=\s*["']([^"']*)["']/i.exec(attributes)?.[1];
    if (!className?.split(/\s+/).includes("announcement-card")) continue;
    const href = /\bhref\s*=\s*["']([^"']+)["']/i.exec(attributes)?.[1];
    const url = href ? officialAnnouncementUrl(href, "sgk") : null;
    const day = classText(anchor[2], "date-day");
    const monthName = classText(anchor[2], "date-month")?.toLocaleLowerCase("tr-TR");
    const year = classText(anchor[2], "date-year");
    const title = classText(anchor[2], "announcement-title");
    const month = monthName ? turkishMonths.indexOf(monthName) + 1 : 0;
    const publishedAt = day && /^\d{1,2}$/.test(day) && month && year && /^\d{4}$/.test(year)
      ? dateIso(`${year}-${String(month).padStart(2, "0")}-${day.padStart(2, "0")}`, now) : null;
    if (!url || !publishedAt || !title || title.length < 5 || title.length > 1000) continue;
    items.push({ id: `sgk:${new URL(url).pathname.split("/").at(-1)}`, source: "sgk", title, url, publishedAt });
  }
  // An empty HTML document cannot establish that the official list is empty.
  return items.length ? sortedUnique(items).slice(0, MAX_SOURCE_ITEMS) : null;
}

async function readLimitedText(response: Response): Promise<string> {
  const size = Number(response.headers.get("content-length"));
  if (Number.isFinite(size) && size > MAX_RESPONSE_BYTES) throw new Error("Source response too large.");
  if (!response.body) throw new Error("Missing source response body.");
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let received = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      received += chunk.value.byteLength;
      if (received > MAX_RESPONSE_BYTES) throw new Error("Source response too large.");
      text += decoder.decode(chunk.value, { stream: true });
    }
    return text + decoder.decode();
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

type SourceCache = {
  items: readonly Announcement[];
  checkedAt: string | null;
  fetchedAt: string | null;
  expiresAt: number;
  status: AnnouncementSourceStatus["status"];
  pending: Promise<void> | null;
};

type AnnouncementServiceOptions = Readonly<{
  fetch?: typeof globalThis.fetch;
  now?: () => Date;
}>;

/** Cache lives only in the warm server instance; no snapshot is claimed across cold starts. */
export function createAnnouncementService(options: AnnouncementServiceOptions = {}) {
  const request = options.fetch ?? globalThis.fetch;
  const clock = options.now ?? (() => new Date());
  const cache = new Map<AnnouncementSource, SourceCache>(announcementSources.map(({ id }) => [id, {
    items: [], checkedAt: null, fetchedAt: null, expiresAt: 0, status: "unavailable", pending: null,
  }]));

  async function refresh(id: AnnouncementSource): Promise<void> {
    const state = cache.get(id)!;
    if (state.pending) return state.pending;
    if (clock().getTime() < state.expiresAt) return;
    state.pending = (async () => {
      try {
        const response = await request(id === "gib" ? GIB_ANNOUNCEMENTS_API : SGK_ANNOUNCEMENTS_URL, {
          method: id === "gib" ? "POST" : "GET",
          headers: id === "gib" ? { "Content-Type": "application/json", Accept: "application/json" } : { Accept: "text/html" },
          ...(id === "gib" ? { body: JSON.stringify({ type: 0, ilkodu: "UNIVERSAL" }) } : {}),
          cache: "no-store",
          redirect: "error",
          signal: AbortSignal.timeout(10_000),
        });
        if (!response.ok) throw new Error("Source request failed.");
        const text = await readLimitedText(response);
        const items = id === "gib" ? parseGibAnnouncements(JSON.parse(text), clock()) : parseSgkAnnouncements(text, clock());
        if (!items) throw new Error("Source response format changed.");
        state.items = items;
        state.fetchedAt = clock().toISOString();
        state.status = "available";
        state.expiresAt = clock().getTime() + CACHE_MS;
      } catch {
        state.status = state.fetchedAt && clock().getTime() - Date.parse(state.fetchedAt) <= MAX_STALE_MS ? "stale" : "unavailable";
        if (state.status === "unavailable") state.items = [];
        state.expiresAt = clock().getTime() + RETRY_MS;
      } finally {
        state.checkedAt = clock().toISOString();
      }
    })();
    try {
      await state.pending;
    } finally {
      state.pending = null;
    }
  }

  return async function getAnnouncements(): Promise<AnnouncementFeed> {
    await Promise.all(announcementSources.map(({ id }) => refresh(id)));
    const checkedAt = clock().toISOString();
    return {
      items: sortedUnique(announcementSources.flatMap(({ id }) => cache.get(id)!.items)),
      sources: announcementSources.map((source) => {
        const state = cache.get(source.id)!;
        return { ...source, status: state.status, checkedAt: state.checkedAt ?? checkedAt, fetchedAt: state.fetchedAt, itemCount: state.items.length };
      }),
      checkedAt,
      refreshAfterSeconds: ANNOUNCEMENT_REFRESH_SECONDS,
    };
  };
}

export const getAnnouncements = createAnnouncementService();
