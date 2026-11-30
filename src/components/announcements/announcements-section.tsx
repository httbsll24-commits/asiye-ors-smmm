import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { Container } from "@/components/ui/container";
import { getAnnouncements } from "@/lib/data/announcements";
import { AnnouncementsFeed } from "./announcements-feed";
import styles from "./announcements.module.css";

async function CurrentAnnouncements({ preview = false }: { preview?: boolean }) {
  await connection();
  const feed = await getAnnouncements();
  return <AnnouncementsFeed initialFeed={feed} preview={preview} />;
}

export function AnnouncementsSection({ preview = false }: { preview?: boolean }) {
  return <Suspense fallback={<p className={styles.loading} role="status">Resmî duyurular yükleniyor…</p>}><CurrentAnnouncements preview={preview} /></Suspense>;
}

export function LatestAnnouncementsPreview() {
  return (
    <section className={styles.preview} aria-labelledby="latest-announcements-heading">
      <Container>
        <div className={styles.heading}>
          <div><p className={styles.eyebrow}>RESMÎ KAYNAKLARDAN</p><h2 id="latest-announcements-heading">Güncel duyurular</h2></div>
          <Link href="/duyurular" className="ui-button ui-button--secondary">Tüm duyurular</Link>
        </div>
        <AnnouncementsSection preview />
      </Container>
    </section>
  );
}
