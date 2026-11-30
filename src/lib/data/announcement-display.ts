import type { AnnouncementFeed } from "./announcements-shared.ts";

/** Preserve previously displayed, dated records if a cold server loses a source. */
export function retainLastAnnouncements(
  previous: AnnouncementFeed,
  incoming: AnnouncementFeed,
): AnnouncementFeed {
  const retained = incoming.sources.filter((source) => {
    const fetchedAt = previous.sources.find((item) => item.id === source.id)?.fetchedAt;
    const age = fetchedAt ? Date.parse(incoming.checkedAt) - Date.parse(fetchedAt) : NaN;
    const isOlder = fetchedAt && source.fetchedAt && Date.parse(source.fetchedAt) < Date.parse(fetchedAt);
    return (source.status === "unavailable" || isOlder) && age >= 0 && age <= 86_400_000 &&
      previous.items.some((item) => item.source === source.id);
  });
  if (!retained.length) return incoming;

  const retainedIds = new Set(retained.map((source) => source.id));
  const items = [
    ...incoming.items.filter((item) => !retainedIds.has(item.source)),
    ...previous.items.filter((item) => retainedIds.has(item.source)),
  ].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));

  return {
    ...incoming,
    items,
    sources: incoming.sources.map((source) => {
      if (!retainedIds.has(source.id)) return source;
      const lastSource = previous.sources.find((item) => item.id === source.id);
      return {
        ...source,
        status: source.status !== "available" && source.checkedAt >= lastSource!.fetchedAt!
          ? "stale" : lastSource!.status,
        checkedAt: lastSource && lastSource.checkedAt > source.checkedAt ? lastSource.checkedAt : source.checkedAt,
        fetchedAt: lastSource?.fetchedAt ?? null,
        itemCount: items.filter((item) => item.source === source.id).length,
      };
    }),
  };
}

/** A failed API request cannot establish that an official source was checked. */
export function markAnnouncementTransportFailure(feed: AnnouncementFeed, now: number): AnnouncementFeed {
  const items = feed.items.filter((item) => {
    const fetchedAt = feed.sources.find((source) => source.id === item.source)?.fetchedAt;
    const age = fetchedAt ? now - Date.parse(fetchedAt) : NaN;
    return age >= 0 && age <= 86_400_000;
  });
  return {
    ...feed,
    items,
    sources: feed.sources.map((source) => ({
      ...source,
      status: items.some((item) => item.source === source.id) ? "stale" : "unavailable",
      itemCount: items.filter((item) => item.source === source.id).length,
    })),
  };
}
