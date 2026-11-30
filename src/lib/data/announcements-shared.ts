export const ANNOUNCEMENT_REFRESH_SECONDS = 300;

export const announcementSources = [
  { id: "gib", label: "Gelir İdaresi Başkanlığı", url: "https://www.gib.gov.tr/duyuru-arsivi/guncel" },
  { id: "sgk", label: "Sosyal Güvenlik Kurumu", url: "https://www.sgk.gov.tr/duyuru" },
] as const;

export type AnnouncementSource = (typeof announcementSources)[number]["id"];

export type Announcement = Readonly<{
  id: string;
  source: AnnouncementSource;
  title: string;
  url: string;
  publishedAt: string;
}>;

export type AnnouncementSourceStatus = Readonly<{
  id: AnnouncementSource;
  label: string;
  url: string;
  status: "available" | "stale" | "unavailable";
  checkedAt: string;
  fetchedAt: string | null;
  itemCount: number;
}>;

export type AnnouncementFeed = Readonly<{
  items: readonly Announcement[];
  sources: readonly AnnouncementSourceStatus[];
  checkedAt: string;
  refreshAfterSeconds: number;
}>;
