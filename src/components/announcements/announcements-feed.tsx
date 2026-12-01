"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink, RefreshCw } from "lucide-react";
import type { AnnouncementFeed } from "@/lib/data/announcements-shared";
import { markAnnouncementTransportFailure, retainLastAnnouncements } from "@/lib/data/announcement-display";
import styles from "./announcements.module.css";

const dateFormat = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeZone: "UTC" });
const timeFormat = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "short", timeStyle: "short", timeZone: "Europe/Istanbul",
});

export function AnnouncementsFeed({ initialFeed, preview = false }: {
  initialFeed: AnnouncementFeed;
  preview?: boolean;
}) {
  const [feed, setFeed] = useState(initialFeed);
  const [source, setSource] = useState<"all" | "gib" | "sgk">("all");
  const [refreshing, setRefreshing] = useState(false);
  const [transportFailed, setTransportFailed] = useState(false);
  const [refreshNotice, setRefreshNotice] = useState("");
  const activeRequest = useRef<AbortController | null>(null);
  const pendingOperation = useRef<Promise<void> | null>(null);
  const lastAttempt = useRef(0);

  const refresh = useCallback((manual = false) => {
    if (pendingOperation.current) return pendingOperation.current;
    if (!manual && Date.now() - lastAttempt.current < 60_000) return;
    const controller = new AbortController();
    activeRequest.current = controller;
    lastAttempt.current = Date.now();
    setRefreshing(true);
    const operation = (async () => {
      try {
        const response = await fetch("/api/duyurular", {
          cache: "no-store", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(25_000)]),
        });
        if (!response.ok) throw new Error("Announcements unavailable");
        const incoming: AnnouncementFeed = await response.json();
        if (controller.signal.aborted) return;
        if (!Array.isArray(incoming.items) || !Array.isArray(incoming.sources)) throw new Error("Invalid feed");
        setFeed((previous) => retainLastAnnouncements(previous, incoming));
        setTransportFailed(false);
        if (manual) setRefreshNotice("Duyuru kontrolü tamamlandı. Kaynak durumları aşağıda gösteriliyor.");
      } catch {
        if (!controller.signal.aborted) {
          setTransportFailed(true);
          setFeed((previous) => markAnnouncementTransportFailure(previous, Date.now()));
          if (manual) setRefreshNotice("Duyurular yenilenemedi. Lütfen yeniden deneyin veya resmî kaynakları açın.");
        }
      }
    })().finally(() => {
      if (activeRequest.current === controller) {
        activeRequest.current = null;
        pendingOperation.current = null;
        if (!controller.signal.aborted) setRefreshing(false);
      }
    });
    pendingOperation.current = operation;
    return operation;
  }, []);

  useEffect(() => {
    let disposed = false;
    let timer: number;
    const whenVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    const poll = async () => {
      if (document.visibilityState === "visible") await refresh();
      // Start the next interval after the response: a five-minute source cache
      // must expire before the next poll, including a slow initial request.
      if (!disposed) timer = window.setTimeout(() => void poll(), 300_000);
    };
    // Also refresh when revisiting a page retained in the client router cache.
    timer = window.setTimeout(() => void poll(), 0);
    window.addEventListener("focus", whenVisible);
    document.addEventListener("visibilitychange", whenVisible);
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      window.removeEventListener("focus", whenVisible);
      document.removeEventListener("visibilitychange", whenVisible);
      activeRequest.current?.abort();
      activeRequest.current = null;
      pendingOperation.current = null;
      lastAttempt.current = 0;
    };
  }, [refresh]);

  const filtered = feed.items.filter((item) => source === "all" || item.source === source);
  const visibleItems = preview ? filtered.slice(0, 3) : filtered;
  const CardHeading = preview ? "h3" : "h2";

  return (
    <div className={styles.feed} data-announcements-feed data-preview={preview} data-last-check={feed.checkedAt}>
      {!preview && (
        <div className={styles.toolbar}>
          <div className={styles.filters} role="group" aria-label="Duyuru kaynağı">
            {([{ id: "all", label: "Tümü" }, { id: "gib", label: "GİB" }, { id: "sgk", label: "SGK" }] as const).map((option) => (
              <button key={option.id} type="button" aria-pressed={source === option.id} onClick={() => setSource(option.id)}>{option.label}</button>
            ))}
          </div>
          <button type="button" className={styles.refresh} disabled={refreshing} onClick={() => void refresh(true)}>
            <RefreshCw size={16} aria-hidden="true" />{refreshing ? "Kontrol ediliyor…" : "Yenile"}
          </button>
        </div>
      )}
      <p className={styles.srOnly} role="status">{refreshNotice}</p>
      {transportFailed && <p className={styles.warning} role="status">Güncelleme bağlantısı kurulamadı. Gösterilen kayıtlar son alınan bilgilerdir; güncelliğini resmî kaynaktan kontrol edin.</p>}
      <ul className={styles.sourceStatus} aria-label="Resmî kaynakların güncelleme durumu">
        {feed.sources.map((item) => (
          <li key={item.id} data-source-status={item.status}>
            <a href={item.url} target="_blank" rel="noopener noreferrer">{item.id === "gib" ? "GİB" : "SGK"}<ExternalLink size={13} aria-hidden="true" /><span className={styles.srOnly}> (yeni sekmede açılır)</span></a>
            <span>{item.status === "available" ? "Son alım" : item.status === "stale" ? "Güncelleme yapılamadı · Son alım" : item.fetchedAt ? "Ulaşılamıyor · Son başarılı alım" : "Şu anda ulaşılamıyor"}
              {item.fetchedAt && <>: <time dateTime={item.fetchedAt}>{timeFormat.format(new Date(item.fetchedAt))}</time></>}
            </span>
          </li>
        ))}
      </ul>
      {visibleItems.length > 0 ? (
        <ul className={`${styles.list} ${preview ? styles.previewList : ""}`}>
          {visibleItems.map((item) => (
            <li key={item.id} className={styles.card}>
              <div className={styles.cardMeta}><span className={styles.badge}>{item.source === "gib" ? "GİB" : "SGK"}</span><time dateTime={item.publishedAt}>{dateFormat.format(new Date(`${item.publishedAt}T00:00:00Z`))}</time></div>
              <CardHeading className={styles.cardHeading}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}<span className={styles.srOnly}> (resmî kaynak, yeni sekmede açılır)</span></a></CardHeading>
              <span className={styles.cardAction} aria-hidden="true">Resmî duyuruyu incele <ExternalLink size={15} /></span>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}><p>{feed.sources.some((item) => item.status !== "unavailable") ? "Bu kaynak için gösterilebilecek duyuru bulunamadı." : "Duyurulara şu anda ulaşılamıyor."}</p><p>Güncel bilgiler için yukarıdaki resmî kaynak bağlantılarını kullanabilirsiniz.</p></div>
      )}
      {!preview && <p className={styles.refreshNote}>Sayfa açıkken beş dakikada bir kontrol edilir; sekmeye döndüğünüzde de yeniden sorgulanır. Duyurunun tam metni ve geçerli ayrıntıları resmî kaynaktan inceleyin.</p>}
    </div>
  );
}
