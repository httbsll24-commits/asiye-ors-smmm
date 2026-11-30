import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, MessagesSquare, Megaphone } from "lucide-react";
import { InteriorPage } from "@/components/content/interior-page";
import { business } from "@/config/business";
import styles from "@/components/sections/home/homepage-summary.module.css";

export const metadata: Metadata = {
  title: `Bilgi Merkezi | ${business.name}`,
  description: "GİB ve SGK duyuruları, kaynaklı vergi takvimi ve sıkça sorulan sorulara ulaşın.",
  alternates: { canonical: "/bilgi-merkezi" },
};

const resources = [
  {
    href: "/duyurular",
    title: "Resmî duyurular",
    description: "Gelir İdaresi Başkanlığı ve Sosyal Güvenlik Kurumu duyurularını kaynak bağlantılarıyla takip edin.",
    action: "Duyuruları görüntüleyin",
    icon: Megaphone,
  },
  {
    href: "/vergi-takvimi",
    title: "Vergi takvimi",
    description: "Yaklaşan ve ileri tarihli yükümlülükleri Gelir İdaresi Başkanlığı kaynağıyla inceleyin.",
    action: "Takvimi inceleyin",
    icon: CalendarDays,
  },
  {
    href: "/sikca-sorulan-sorular",
    title: "Sıkça sorulan sorular",
    description: "İlk görüşme, büro bilgileri ve hizmetlerin kapsamı hakkında temel soruların yanıtlarına ulaşın.",
    action: "Soruları okuyun",
    icon: MessagesSquare,
  },
] as const;

export default function KnowledgePage() {
  return (
    <InteriorPage
      pathname="/bilgi-merkezi"
      title="Bilgi merkezi"
      eyebrow="KAYNAKLI BİLGİ"
      description="Duyurulara, takvime ve merak ettiğiniz temel bilgilere tek bir yerden ulaşın."
      breadcrumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Bilgi Merkezi" }]}
    >
      <div className={styles.resourceGrid}>
        {resources.map(({ href, title, description, action, icon: Icon }) => (
          <Link className={styles.resource} href={href} key={href}>
            <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
            <h2>{title}</h2>
            <p>{description}</p>
            <span>{action}</span>
          </Link>
        ))}
      </div>
      <section className={styles.sources} aria-labelledby="official-sources-heading">
        <h2 id="official-sources-heading">Resmî kaynaklara doğrudan erişim</h2>
        <ul>
          <li><a href="https://www.gib.gov.tr/">Gelir İdaresi Başkanlığı</a></li>
          <li><a href="https://www.sgk.gov.tr/">Sosyal Güvenlik Kurumu</a></li>
          <li><a href="https://www.tcmb.gov.tr/">Türkiye Cumhuriyet Merkez Bankası</a></li>
        </ul>
      </section>
    </InteriorPage>
  );
}
