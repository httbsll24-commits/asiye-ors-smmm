import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { business } from "@/config/business";
import { footerApproachItems, footerNavigationItems, resolveNavigationHref } from "@/config/navigation";
import styles from "./layout.module.css";

const copyrightYear = 2026;

export type SiteFooterProps = Readonly<{ pagePath?: string }>;

export function SiteFooter({ pagePath = "/" }: SiteFooterProps = {}) {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.footerGrid}>
          <div className={styles.footerIdentity}>
            <svg
              className={styles.footerMark}
              viewBox="0 0 48 42"
              fill="none"
              aria-hidden="true"
            >
              <path d="M5 35V20L15 14V35M20 35V10L30 4V35M35 35V18L43 13V35" />
              <path d="M2 40H46M5 9L15 3" />
            </svg>
            <Link
              href="/"
              className={styles.footerBrand}
              aria-label={`${business.name} ana sayfa`}
            >
              {business.name}
            </Link>
            <p className={styles.footerTitle}>{business.legalTitle}</p>
            <p className={styles.footerLocation}>
              {business.address.locality} / {business.address.region}
            </p>
          </div>

          <div>
            <h2 className={styles.footerLabel}>Hızlı erişim</h2>
            <nav aria-label="Alt menü">
              <ul className={styles.footerList}>
                {footerNavigationItems.map((item) => (
                  <li key={item.href}>
                    <a href={resolveNavigationHref(item.href, pagePath)}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h2 className={styles.footerLabel}>Hizmet yaklaşımı</h2>
            <ul className={styles.footerList}>
              {footerApproachItems.map((item) => (
                <li key={item.href}>
                  <a href={resolveNavigationHref(item.href, pagePath)}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.footerLabel}>İletişim</h2>
            <address className={styles.footerAddress}>
              <a
                className={styles.footerPhone}
                href={`tel:${business.phone.e164}`}
                aria-label={`${business.phone.display} numarasını arayın`}
              >
                <Phone size={18} strokeWidth={1.6} aria-hidden="true" />
                <span>{business.phone.display}</span>
                <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <p className={styles.footerStreet}>
                <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{business.address.display}</span>
              </p>
            </address>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© {copyrightYear} {business.name}. Tüm hakları saklıdır.</p>
          <a href="#main-content">Sayfanın başına dön ↑</a>
        </div>
      </Container>
    </footer>
  );
}
