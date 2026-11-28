import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Files, MessageSquare, Phone, ListChecks } from "lucide-react";
import { InteriorPage } from "@/components/content/interior-page";
import { business } from "@/config/business";
import styles from "@/components/content/interior.module.css";

const experienceDate = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Istanbul",
}).format(new Date(`${business.experience.reportedAt}T12:00:00Z`));

export const metadata: Metadata = {
  title: `Hakkımızda | ${business.name}`,
  description: `${business.contactPerson}, ${business.address.locality} / ${business.address.region}’da ${business.legalTitle}. Mesleki kimlik, büro ve iletişim bilgileri.`,
  alternates: { canonical: "/hakkimizda" },
};

export default function AboutPage() {
  return (
    <InteriorPage
      pathname="/hakkimizda"
      title={`${business.contactPerson} hakkında`}
      eyebrow="KURUMSAL"
      description={`${business.address.locality} / ${business.address.region}’da mali müşavirlik ihtiyaçlarınız için doğrudan bir iletişim noktası.`}
      breadcrumbs={[
        { label: "Ana Sayfa", href: "/" },
        { label: "Hakkımızda" },
      ]}
    >
      <section className={styles.profileGrid} aria-labelledby="professional-identity-heading">
        <div className={styles.prose}>
          <p className={styles.sectionLabel}>MESLEKİ KİMLİK</p>
          <h2 id="professional-identity-heading">
            İşletmenizi ve önceliklerinizi konuşarak başlayın.
          </h2>
          <p>
            {business.contactPerson}, {business.address.locality} / {business.address.region}’da{" "}
            {business.legalTitle} olarak hizmet vermektedir.
          </p>
          <p>
            İşletmenizin mevcut durumunu, öncelikli sorularınızı ve ihtiyaç
            duyduğunuz desteği doğrudan kendisiyle görüşebilirsiniz. Hizmetin
            kapsamını ve görüşme ayrıntılarını telefonla öğrenebilirsiniz.
          </p>
          <p>
            {experienceDate} tarihli beyana göre mesleki deneyimi{" "}
            {business.experience.yearsReported} yıldır.
          </p>
          <Link href="/hizmetler" className={styles.inlineLink}>
            Hizmetler hakkında bilgi alın
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <aside className={styles.profileCard} aria-label="Mesleki bilgiler">
          <p className={styles.profileName}>{business.name}</p>
          <dl className={styles.facts}>
            <div>
              <dt>Mesleki unvan</dt>
              <dd>{business.legalTitle}</dd>
            </div>
            <div>
              <dt>Hizmet bölgesi</dt>
              <dd>{business.address.locality} / {business.address.region}</dd>
            </div>
            <div>
              <dt>Bildirilen mesleki deneyim</dt>
              <dd>
                {business.experience.yearsReported} yıl
                <span>{experienceDate} tarihli beyan</span>
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className={styles.section} aria-labelledby="first-meeting-heading">
        <div className={styles.sectionHeading}>
          <h2 id="first-meeting-heading">İlk görüşmede neleri paylaşabilirsiniz?</h2>
          <p>
            Görüşmeye, işletmenizin mevcut durumunu ve yanıt aradığınız soruları
            kısaca anlatarak başlayabilirsiniz.
          </p>
        </div>
        <div className={styles.approachGrid}>
          <div className={styles.approachCard}>
            <Files size={23} strokeWidth={1.5} aria-hidden="true" />
            <h3>İşletmenizin mevcut durumu</h3>
            <p>Faaliyet alanınızı ve görüşmek istediğiniz mali konuları özetleyin.</p>
          </div>
          <div className={styles.approachCard}>
            <MessageSquare size={23} strokeWidth={1.5} aria-hidden="true" />
            <h3>Öncelikli sorularınız</h3>
            <p>İlk görüşmede üzerinde durmak istediğiniz soruları paylaşın.</p>
          </div>
          <div className={styles.approachCard}>
            <ListChecks size={23} strokeWidth={1.5} aria-hidden="true" />
            <h3>Beklediğiniz destek</h3>
            <p>İhtiyaç duyduğunuz desteğin kapsamını ve ayrıntılarını konuşun.</p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="office-contact-heading">
        <div className={styles.officePanel}>
          <div>
            <h2 id="office-contact-heading">Büro ve iletişim bilgileri</h2>
            <address>{business.address.display}</address>
          </div>
          <div className={styles.officeActions}>
            <a className={styles.inlineLink} href={`tel:${business.phone.e164}`}>
              <Phone size={17} aria-hidden="true" />
              {business.phone.display}
            </a>
            <Link href="/sikca-sorulan-sorular" className={styles.inlineLink}>
              Sıkça sorulan sorular
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </InteriorPage>
  );
}
