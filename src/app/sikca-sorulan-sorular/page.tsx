import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqList } from "@/components/content/faq-list";
import { InteriorPage } from "@/components/content/interior-page";
import { business } from "@/config/business";
import { getPublishedFaqs } from "@/lib/content/catalog";
import styles from "@/components/content/interior.module.css";

export const metadata: Metadata = {
  title: `Sıkça Sorulan Sorular | ${business.name}`,
  description: `${business.name} ile iletişim, ${business.address.locality}’deki büro konumu ve ilk görüşme hakkında sıkça sorulan soruların yanıtları.`,
  alternates: { canonical: "/sikca-sorulan-sorular" },
};

export default function FrequentlyAskedQuestionsPage() {
  const faqs = getPublishedFaqs();

  return (
    <InteriorPage
      pathname="/sikca-sorulan-sorular"
      title="Sıkça sorulan sorular"
      eyebrow="İLK GÖRÜŞMEDEN ÖNCE"
      description="İletişim, büro konumu ve ilk görüşme öncesinde merak edebileceğiniz konular."
      breadcrumbs={[
        { label: "Ana Sayfa", href: "/" },
        { label: "Sıkça Sorulan Sorular" },
      ]}
    >
      <div className={styles.faqPageGrid}>
        <aside className={styles.faqIntro} aria-labelledby="faq-intro-heading">
          <h2 id="faq-intro-heading">Sorunuzdan başlayın.</h2>
          <p>
            Görüşme ve iletişimle ilgili temel bilgilere bu bölümden
            ulaşabilirsiniz. Farklı bir sorunuz varsa {business.contactPerson} ile
            telefonla görüşebilirsiniz.
          </p>
          <div className={styles.faqIntroLinks}>
            <Link href="/hizmetler" className={styles.inlineLink}>
              Hizmetlere göz atın
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/hakkimizda" className={styles.inlineLink}>
              Mesleki kimliği tanıyın
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </aside>
        <section aria-label="Genel sorular ve yanıtları">
          <FaqList items={faqs} />
        </section>
      </div>
    </InteriorPage>
  );
}
