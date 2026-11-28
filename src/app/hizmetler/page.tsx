import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Phone } from "lucide-react";
import { InteriorPage } from "@/components/content/interior-page";
import { ServiceCards } from "@/components/content/service-content";
import { business } from "@/config/business";
import { getPublishedServices } from "@/lib/content/catalog";
import styles from "@/components/content/service-content.module.css";

export const metadata: Metadata = {
  title: `Hizmetler | ${business.name}`,
  description: `${business.address.locality} / ${business.address.region}’da ${business.contactPerson} ile mali müşavirlik hizmetinin kapsamını ve işletmenizin ihtiyaçlarını görüşün.`,
  alternates: { canonical: "/hizmetler" },
};

export default function ServicesPage() {
  const services = getPublishedServices();
  return (
    <InteriorPage pathname="/hizmetler" eyebrow="HİZMETLER" title="İşletmenizin ihtiyacından başlayalım." description="Hizmetin kapsamını, işletmenizin mevcut durumunu ve sorularınızı doğrudan konuşun." breadcrumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Hizmetler" }]}>
      {services.length > 0 ? <ServiceCards items={services} /> : (
        <section className={styles.empty} aria-labelledby="service-information-heading" data-services-state="awaiting-confirmation">
          <div>
            <span className={styles.icon}><BookOpen size={28} strokeWidth={1.6} aria-hidden="true" /></span>
            <h2 id="service-information-heading">Hizmet ayrıntıları için görüşün.</h2>
            <p>Hizmet ayrıntıları henüz bu sayfada yer almıyor. İhtiyaç duyduğunuz desteği ve hizmet kapsamını öğrenmek için {business.contactPerson} ile doğrudan iletişime geçebilirsiniz.</p>
            <div className={styles.emptyActions}><a className="ui-button ui-button--primary" href={`tel:${business.phone.e164}`}><Phone size={17} aria-hidden="true" />{business.phone.display}</a><Link href="/sikca-sorulan-sorular" className={styles.textLink}>Sıkça sorulan sorular <ArrowRight size={15} aria-hidden="true" /></Link></div>
          </div>
          <div className={styles.preparation}><h3>Görüşmeden önce</h3><p>İşletmenizin faaliyet alanını, mevcut durumunu ve görüşmek istediğiniz konuları belirleyin. Kapsama ilişkin sorularınızı ilk görüşmede paylaşabilirsiniz.</p><Link className={styles.textLink} href="/hakkimizda">Asiye Örs hakkında <ArrowRight size={15} aria-hidden="true" /></Link></div>
        </section>
      )}
    </InteriorPage>
  );
}
