import Image from "next/image";
import { ArrowRight, BarChart3, Building2, CalendarDays, ChevronRight, ClipboardList, FileText, House, MapPin, MessageCircle, Phone, Plus, ShieldCheck, UsersRound } from "lucide-react";
import { Container } from "@/components/ui";
import { business } from "@/config/business";
import { getPublishedFaqs, getPublishedServices } from "@/lib/content/catalog";
import { FaqAnswer } from "@/components/content/faq-list";
import { ServiceIcon } from "@/components/content/service-content";
import { ContactSection } from "@/components/contact/contact-section";
import { FinancialOverview } from "./financial-overview";
import styles from "./home.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.heroScene} aria-hidden="true" />
      <Container className={styles.heroGrid}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}><span aria-hidden="true">—</span> {business.address.locality.toLocaleUpperCase("tr-TR")} / {business.address.region.toLocaleUpperCase("tr-TR")}</p>
          <h1 id="hero-heading" className={styles.heroHeading}>{business.address.locality}’de<br />İşletmenize Yakın<br /><span>Mali Müşavirlik</span></h1>
          <p className={styles.heroDescription}>{business.name} ile işletmenizin ihtiyaçlarını ve mali müşavirlik hizmetinin kapsamını görüşün. Sorularınız için doğrudan iletişime geçebilirsiniz.</p>
          <div className={styles.actions}>
            <a className="ui-button ui-button--primary" href={"tel:" + business.phone.e164}>Ön görüşme için arayın <ArrowRight size={16} aria-hidden="true" /></a>
            <a className="ui-button ui-button--secondary" href="#hizmetler">Hizmet yaklaşımı</a>
          </div>
          <ul className={styles.trustPoints}>
            <li><ShieldCheck size={18} aria-hidden="true" />Mesleki kimlik</li>
            <li><ClipboardList size={18} aria-hidden="true" />İhtiyacınızı konuşun</li>
            <li><UsersRound size={18} aria-hidden="true" />Doğrudan iletişim</li>
          </ul>
        </div>
        <FinancialOverview />
      </Container>
    </section>
  );
}

export function ServiceOverview() {
  const verifiedServices = getPublishedServices();
  return (
    <section id="hizmetler" tabIndex={-1} className={styles.services} aria-labelledby="services-heading">
      <Container>
        <div className={styles.serviceHeading}>
          <div><p className={styles.eyebrow}>HİZMETLERİMİZ</p><h2 id="services-heading">İşletmenizin ihtiyaçlarına yönelik hizmetler</h2></div>
          <p className={styles.serviceNotice}><ShieldCheck size={15} aria-hidden="true" />Hizmetin kapsamı için doğrudan iletişime geçin.</p>
        </div>
        {verifiedServices.length > 0 ? (
          <div className={styles.serviceGrid}>{verifiedServices.map(({ id, slug, title, summary }, index) => (
            <article key={id} data-service-id={id} className={styles.serviceCard}>
              <div className={styles.serviceCardTop}>
                <span className={styles.serviceIcon} aria-hidden="true"><ServiceIcon id={id} /></span>
                <span className={styles.cardNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{title}</h3>
              <p>{summary}</p>
              <a href={`/hizmetler/${slug}`}>Detaylı bilgi <ArrowRight size={15} aria-hidden="true" /></a>
            </article>
          ))}</div>
        ) : (
          <div className={styles.serviceEmpty}><p>İşletmenizin mevcut durumunu, sorularınızı ve beklediğiniz desteği {business.contactPerson} ile konuşarak başlayın.</p><a href="#iletisim">İletişim bilgileri <ArrowRight size={15} aria-hidden="true" /></a></div>
        )}
      </Container>
    </section>
  );
}

export function AboutSection() {
  const features = [
    { icon: MapPin, text: business.address.locality + " / " + business.address.region },
    { icon: Building2, text: business.legalTitle },
    { icon: CalendarDays, text: business.experience.yearsReported + " yıllık mesleki deneyim" },
    { icon: UsersRound, text: "Doğrudan iletişim" },
  ];
  return (
    <section id="hakkimizda" tabIndex={-1} className={styles.about} aria-labelledby="about-heading">
      <Container className={styles.aboutGrid}>
        <div className={styles.aboutContent}>
          <p className={styles.eyebrow}>HAKKIMIZDA</p><h2 id="about-heading">İşletmenize yakın mali müşavirlik</h2>
          <p>{business.contactPerson}, {business.address.locality} / {business.address.region}’da {business.legalTitle} olarak hizmet vermektedir. İşletmenizin ihtiyaçlarını ve beklediğiniz desteğin kapsamını doğrudan kendisiyle konuşabilirsiniz.</p>
          <ul className={styles.aboutFeatures}>{features.map(({ icon: Icon, text }) => <li key={text}><Icon size={19} aria-hidden="true" /><span>{text}</span></li>)}</ul>
          <a className={styles.aboutLink} href="/hakkimizda">Asiye Örs hakkında <ArrowRight size={14} aria-hidden="true" /></a>
        </div>
        <div className={styles.aboutVisual}>
          <Image src="/images/office-documents-r2.png" alt="Temsili belge ve kalem kompozisyonu; gerçek büro fotoğrafı değildir." fill sizes="(max-width: 767px) 100vw, 45vw" />
          <p className={styles.aboutExperience}><BarChart3 size={30} aria-hidden="true" /><span><strong>{business.experience.yearsReported} YIL</strong><small>Mesleki deneyim</small></span></p>
          <span className={styles.photoLabel}>Temsili görsel</span>
        </div>
      </Container>
    </section>
  );
}

export function WhyUsSection() {
  const reasons = [
    { title: "Yerel iletişim", text: business.address.locality + " / " + business.address.region + "’daki büro bilgilerine doğrudan ulaşın.", icon: MapPin },
    { title: "Mesleki muhatap", text: business.legalTitle + " " + business.contactPerson + " ile sorularınızı görüşün.", icon: FileText },
    { title: "İhtiyaçtan başlayın", text: "Mali konuları ve önceliklerinizi ilk görüşmede paylaşın.", icon: MessageCircle },
    { title: "Kapsamı konuşun", text: "Beklediğiniz desteğin ayrıntılarını doğrudan sorun.", icon: House },
  ];
  return (
    <section id="neden-biz" tabIndex={-1} className={styles.why} aria-labelledby="why-heading">
      <Container>
        <p className={styles.eyebrow}>NEDEN {business.contactPerson.toLocaleUpperCase("tr-TR")}?</p>
        <h2 id="why-heading">Mesleki bir muhatap, doğrudan iletişim.</h2>
        <div className={styles.whyGrid}>{reasons.map(({ title, text, icon: Icon }) => (
          <article className={styles.whyCard} key={title}><span className={styles.iconCircle}><Icon size={24} aria-hidden="true" /></span><div><h3>{title}</h3><p>{text}</p></div></article>
        ))}</div>
      </Container>
    </section>
  );
}

export function ProcessSection() {
  const steps = [
    { title: "Telefonla ulaşın", text: "Görüşmek istediğiniz konuyu paylaşın.", icon: UsersRound },
    { title: "İşletmenizi anlatın", text: "Mevcut durumu ve önceliklerinizi özetleyin.", icon: ClipboardList },
    { title: "Kapsamı konuşun", text: "İhtiyaç duyduğunuz desteği sorun.", icon: FileText },
    { title: "Sonraki adımı görüşün", text: "Görüşmenin ayrıntılarını değerlendirin.", icon: CalendarDays },
  ];
  return (
    <section id="surec" tabIndex={-1} className={styles.process} aria-labelledby="process-heading">
      <Container>
        <p className={styles.eyebrow}>GÖRÜŞMEYE NASIL BAŞLAYABİLİRSİNİZ?</p>
        <h2 id="process-heading">Basit adımlarla ilk görüşmeye doğru.</h2>
        <ol className={styles.steps}>{steps.map(({ title, text, icon: Icon }, index) => (
          <li key={title}><span className={styles.processIcon}><Icon size={24} aria-hidden="true" /></span><div><h3><span>0{index + 1}</span>{title}</h3><p>{text}</p></div>{index < steps.length - 1 && <ArrowRight className={styles.stepArrow} size={17} aria-hidden="true" />}</li>
        ))}</ol>
      </Container>
    </section>
  );
}

export function ContactBand() {
  return (
    <section className={styles.contactBand} data-surface="dark" aria-labelledby="contact-band-heading">
      <Container className={styles.contactBandInner}>
        <span className={styles.bandIcon}><CalendarDays size={26} aria-hidden="true" /></span>
        <div className={styles.bandCopy}><h2 id="contact-band-heading">Mali süreçlerinizi birlikte konuşalım.</h2><p>Sorularınız için telefonla doğrudan iletişime geçebilirsiniz.</p></div>
        <a className={styles.bandPhone} href={"tel:" + business.phone.e164}><Phone size={23} aria-hidden="true" />{business.phone.display}</a>
        <a className="ui-button ui-button--accent" href={"tel:" + business.phone.e164}>Hemen arayın <ArrowRight size={17} aria-hidden="true" /></a>
      </Container>
    </section>
  );
}

export function FaqSection() {
  const faqs = getPublishedFaqs();
  return (
    <section id="sikca-sorulan-sorular" tabIndex={-1} className={styles.faq} aria-labelledby="faq-heading">
      <Container className={styles.faqGrid}>
        <div><p className={styles.eyebrow}>SIK SORULAN SORULAR</p><h2 id="faq-heading">Merak ettikleriniz</h2><p className={styles.faqIntro}>İlk görüşme öncesinde bilmek isteyebileceğiniz birkaç ayrıntı.</p><a className={styles.aboutLink} href="/sikca-sorulan-sorular">Tüm sorular <ArrowRight size={14} aria-hidden="true" /></a></div>
        <div className={styles.faqList}>{faqs.map(({ question, answer }) => (
          <details key={question} className={styles.faqItem}><summary><ChevronRight size={14} aria-hidden="true" /><span>{question}</span><Plus size={14} aria-hidden="true" /></summary><div className={styles.faqAnswer}><p><FaqAnswer answer={answer} /></p></div></details>
        ))}</div>
      </Container>
    </section>
  );
}

export function ContactSummary() {
  return <ContactSection />;
}
