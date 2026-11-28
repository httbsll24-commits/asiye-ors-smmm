import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { business } from "@/config/business";
import { getPublishedServices } from "@/lib/content/catalog";
import { isVerificationPublishable } from "@/lib/content/validation";
import { ContactForm } from "./contact-form";
import styles from "./contact-section.module.css";

export function ContactSection() {
  const whatsappEnabled = business.whatsapp.enabled &&
    isVerificationPublishable(business.whatsapp.verification);
  const whatsappHref = `https://wa.me/${business.phone.e164.replace(/\D/g, "")}`;
  const topics = getPublishedServices().map((service) => service.title);

  return (
    <section
      id="iletisim"
      tabIndex={-1}
      data-surface="dark"
      className={styles.contact}
      aria-labelledby="contact-heading"
    >
      <Container className={styles.layout}>
        <div className={styles.information}>
          <p className={styles.eyebrow}>İLETİŞİM</p>
          <h2 id="contact-heading" className={styles.heading}>
            Mali konuları<br />birlikte konuşalım.
          </h2>
          <p className={styles.description}>
            {business.name} ile işletmenizin ihtiyaçlarını ve sorularınızı
            görüşün. {whatsappEnabled
              ? "Telefonla arayabilir veya WhatsApp üzerinden yazabilirsiniz."
              : "Telefonla doğrudan iletişime geçebilirsiniz."}
          </p>

          <div className={styles.facts}>
            <a
              className={`${styles.factCard} ${styles.factLink}`}
              href={`tel:${business.phone.e164}`}
              aria-label={`${business.phone.display} numarasını telefonla arayın`}
            >
              <span className={styles.factTop}>
                <span className={styles.factIcon}>
                  <Phone size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className={styles.factLabel}>Telefon</span>
              </span>
              <strong className={styles.factValue}>{business.phone.display}</strong>
              <span className={styles.factAction}>
                Telefonla arayın
              </span>
            </a>

            {whatsappEnabled && (
              <a
                className={`${styles.factCard} ${styles.factLink}`}
                href={whatsappHref}
                aria-label={`${business.phone.display} numarasına WhatsApp üzerinden yazın`}
              >
                <span className={styles.factTop}>
                  <span className={styles.factIcon}>
                    <MessageCircle size={21} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className={styles.factLabel}>WhatsApp</span>
                </span>
                <strong className={styles.factValue}>{business.phone.display}</strong>
                <span className={styles.factAction}>
                  WhatsApp’tan yazın
                </span>
              </a>
            )}

            <div className={`${styles.factCard} ${styles.addressCard}`}>
              <span className={styles.factIcon}>
                <MapPin size={23} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div className={styles.addressCopy}>
                <p className={styles.factLabel}>Büro adresi</p>
                <address className={styles.address}>{business.address.display}</address>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.formPanel}>
          <h3 className={styles.formHeading}>
            {whatsappEnabled ? "Ön görüşme için yazın." : "Telefonla görüşelim."}
          </h3>
          <p className={styles.formDescription}>
            İşletmenizden ve görüşmek istediğiniz konudan kısaca söz edin.
          </p>
          {whatsappEnabled ? (
            <ContactForm
              phone={{ display: business.phone.display, e164: business.phone.e164 }}
              topics={topics}
            />
          ) : (
            <a className="ui-button ui-button--accent" href={`tel:${business.phone.e164}`}>
              Telefonla görüşün
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}
