import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { business } from "@/config/business";
import { getNavigationItems, resolveNavigationHref } from "@/config/navigation";
import { Container } from "@/components/ui/container";
import { MobileNavigation } from "./mobile-navigation";
import styles from "./layout.module.css";

export type SiteHeaderProps = Readonly<{ pagePath?: string }>;

export function SiteHeader({ pagePath = "/" }: SiteHeaderProps = {}) {
  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <Container className={styles.topBarInner}>
          <div className={styles.topBarIdentity}>
            <span className={styles.topBarLocation}>
              <MapPin size={12} strokeWidth={1.6} aria-hidden="true" />
              {business.address.locality} / {business.address.region}
            </span>
            <span className={styles.topBarTitle}>{business.legalTitle}</span>
          </div>
          <span className={styles.topBarPhone}>
            <Phone size={11} strokeWidth={1.7} aria-hidden="true" />
            {business.phone.display}
          </span>
        </Container>
      </div>

      <div className={styles.mainBar}>
        <Container className={styles.headerInner}>
          <Link
            href="/"
            className={styles.brand}
            aria-label={`${business.name} ana sayfa`}
          >
            <span className={styles.brandName}>{business.name}</span>
            <span className={styles.brandTitle}>{business.legalTitle}</span>
          </Link>

          <MobileNavigation items={getNavigationItems(pagePath)} pagePath={pagePath} />

          <a
            className={styles.headerCta}
            href={resolveNavigationHref("#iletisim", pagePath)}
            aria-label="İletişime geçin"
          >
            <span className={styles.ctaLabel}>İletişime geçin</span>
            <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
          </a>
        </Container>
      </div>
    </header>
  );
}
