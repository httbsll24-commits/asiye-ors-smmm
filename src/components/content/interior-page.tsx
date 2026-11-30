import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Container } from "@/components/ui/container";
import { business } from "@/config/business";
import { Breadcrumbs, type BreadcrumbItem } from "./breadcrumbs";
import styles from "./interior.module.css";

export type InteriorPageProps = Readonly<{
  pathname: string;
  title: string;
  eyebrow: string;
  description: string;
  breadcrumbs: readonly BreadcrumbItem[];
  children: ReactNode;
  contained?: boolean;
  showContactCallout?: boolean;
}>;

export function ContactCallout() {
  return (
    <section
      className={styles.callout}
      data-surface="dark"
      aria-labelledby="interior-contact-heading"
    >
      <Container className={styles.calloutInner}>
        <div className={styles.calloutCopy}>
          <p className={styles.calloutEyebrow}>DOĞRUDAN İLETİŞİM</p>
          <h2 id="interior-contact-heading">
            İşletmenizin ihtiyaçlarını konuşalım.
          </h2>
          <p>
            Sorularınızı ve beklediğiniz desteği {business.contactPerson} ile
            telefonla paylaşabilirsiniz.
          </p>
        </div>
        <div className={styles.calloutActions}>
          <a
            className="ui-button ui-button--accent"
            href={`tel:${business.phone.e164}`}
            aria-label={`${business.phone.display} numarasını arayın`}
          >
            <Phone size={18} strokeWidth={1.7} aria-hidden="true" />
            {business.phone.display}
            <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
          </a>
          <Link href="/iletisim" className={styles.calloutDetails}>
            İletişim bilgilerini görüntüleyin
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function InteriorPage({
  pathname,
  title,
  eyebrow,
  description,
  breadcrumbs,
  children,
  contained = true,
  showContactCallout = true,
}: InteriorPageProps) {
  return (
    <>
      <SiteHeader pagePath={pathname} />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <div className={styles.titleBand}>
          <Container>
            <Breadcrumbs items={breadcrumbs} />
            <div className={styles.titleContent}>
              <p className={styles.eyebrow}>{eyebrow}</p>
              <h1>{title}</h1>
              <p className={styles.description}>{description}</p>
            </div>
          </Container>
        </div>
        {contained ? <Container className={styles.body}>{children}</Container> : children}
        {showContactCallout && <ContactCallout />}
      </main>
      <SiteFooter pagePath={pathname} />
    </>
  );
}
