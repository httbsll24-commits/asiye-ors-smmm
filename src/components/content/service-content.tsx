import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, Building2, ClipboardList, FileText, Files, Phone } from "lucide-react";
import type { ServiceRecord } from "@/content/services";
import { business } from "@/config/business";
import { getRelatedServices, getServiceFaqs } from "@/lib/content/catalog";
import { FaqList } from "./faq-list";
import styles from "./service-content.module.css";

const serviceIcons = {
  "genel-muhasebe": ClipboardList,
  "defter-tutma": BookOpen,
  "beyanname-islemleri": FileText,
  "vergi-surecleri": BarChart3,
  "sirket-islemleri": Building2,
  "e-donusum": Files,
} as const;

export function ServiceIcon({ id, size = 28 }: Readonly<{ id: string; size?: number }>) {
  const Icon = serviceIcons[id as keyof typeof serviceIcons] ?? ClipboardList;
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}

export function ServiceCards({ items, headingLevel = 2 }: Readonly<{ items: readonly ServiceRecord[]; headingLevel?: 2 | 3 }>) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return (
    <div className={styles.cards}>
      {items.map((service, index) => (
        <article className={styles.card} key={service.id} data-service-id={service.id}>
          <div className={styles.cardTop}>
            <span className={styles.icon}><ServiceIcon id={service.id} /></span>
            <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          </div>
          <Heading><Link href={`/hizmetler/${service.slug}`}>{service.title}</Link></Heading>
          <p className={styles.summary}>{service.summary}</p>
          <Link className={styles.cardLink} href={`/hizmetler/${service.slug}`} aria-label={`${service.title} hakkında bilgi alın`}>Detaylı bilgi <ArrowRight size={15} aria-hidden="true" /></Link>
        </article>
      ))}
    </div>
  );
}

export function ServiceDetailContent({ service }: Readonly<{ service: ServiceRecord }>) {
  const faqs = getServiceFaqs(service);
  const related = getRelatedServices(service);

  return (
    <>
      <div className={styles.detailGrid}>
        <div className={styles.detailBody}>
          <p className={styles.intro}>{service.intro}</p>
          <section id="hizmet-kapsami" aria-labelledby="scope-heading">
            <h2 id="scope-heading">Görüşmede netleştirilecek konular</h2>
            <ul className={styles.checkList}>{service.scopeItems.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section id="kimler-icin" aria-labelledby="audience-heading">
            <h2 id="audience-heading">Kimler için uygun?</h2>
            <ul className={styles.checkList}>{service.audience.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section id="hizmet-sureci" aria-labelledby="process-heading">
            <h2 id="process-heading">İlk görüşmeye hazırlık</h2>
            <ol className={styles.processList}>{service.processSteps.map((step, index) => (
              <li key={step.title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>
            ))}</ol>
          </section>
          {service.requiredDocuments.length > 0 && (
            <section aria-labelledby="preparation-heading"><h2 id="preparation-heading">Görüşmeye hazırlık</h2><ul className={styles.checkList}>{service.requiredDocuments.map((item) => <li key={item}>{item}</li>)}</ul></section>
          )}
          {faqs.length > 0 && <section aria-labelledby="service-faq-heading"><h2 id="service-faq-heading">Bu konudaki sorularınız</h2><FaqList items={faqs} /></section>}
        </div>
        <aside className={styles.sidebar} aria-label="Hizmet hakkında iletişim">
          <span className={styles.icon}><ServiceIcon id={service.id} size={30} /></span>
          <h2>İhtiyacınızı konuşalım.</h2>
          <p>İşletmenizin durumunu ve görüşmek istediğiniz konuyu {business.contactPerson} ile paylaşın. Size uygun hizmet kapsamının ayrıntılarını sorun.</p>
          <a className="ui-button ui-button--primary" href={`tel:${business.phone.e164}`}><Phone size={17} aria-hidden="true" />{business.phone.display}</a>
          <Link href="/hizmetler" className={styles.textLink}>Tüm hizmetler <ArrowRight size={15} aria-hidden="true" /></Link>
          <Link href="/sikca-sorulan-sorular" className={styles.textLink}>Sıkça sorulan sorular <ArrowRight size={15} aria-hidden="true" /></Link>
        </aside>
      </div>
      {related.length > 0 && <section className={styles.related} aria-labelledby="related-heading"><h2 id="related-heading">İlgili hizmetler</h2><ServiceCards items={related} headingLevel={3} /></section>}
    </>
  );
}
