import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/contact-section";
import { InteriorPage } from "@/components/content/interior-page";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: `İletişim | ${business.name}`,
  description: `${business.name} telefon, WhatsApp ve büro adresi. ${business.address.locality} / ${business.address.region}’da ön görüşme için iletişime geçin.`,
  alternates: { canonical: "/iletisim" },
};

export default function ContactPage() {
  return (
    <InteriorPage
      pathname="/iletisim"
      title="Size nasıl yardımcı olabiliriz?"
      eyebrow="İLETİŞİM"
      description="İşletmenizi, önceliklerinizi ve görüşmek istediğiniz konuyu paylaşın."
      breadcrumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "İletişim" }]}
      contained={false}
      showContactCallout={false}
    >
      <ContactSection />
    </InteriorPage>
  );
}
