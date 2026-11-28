import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InteriorPage } from "@/components/content/interior-page";
import { business } from "@/config/business";
import styles from "@/components/content/service-content.module.css";

export const metadata: Metadata = { title: `Sayfa bulunamadı | ${business.name}`, robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <InteriorPage pathname="/404" eyebrow="404" title="Aradığınız sayfa bulunamadı." description="Adres değişmiş veya bu içerik henüz yayımlanmamış olabilir." breadcrumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Sayfa bulunamadı" }]}>
      <div className={styles.notFound}><p>Yayımlanmış sayfalara aşağıdaki bağlantılardan ulaşabilirsiniz. Hizmetin kapsamı hakkındaki sorularınız için iletişim bilgilerini kullanabilirsiniz.</p><div className={styles.emptyActions}><Link href="/" className="ui-button ui-button--primary">Ana sayfaya dön <ArrowRight size={16} aria-hidden="true" /></Link><Link href="/hizmetler" className={styles.textLink}>Hizmetler</Link><Link href="/sikca-sorulan-sorular" className={styles.textLink}>Sıkça sorulan sorular</Link></div></div>
    </InteriorPage>
  );
}
