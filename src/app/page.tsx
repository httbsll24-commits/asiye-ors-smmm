import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero, ServiceOverview, AboutSection, ContactBand } from "@/components/sections/home/home-sections";
import { ExchangeRatesStrip } from "@/components/sections/home/information-areas";
import { LatestAnnouncementsPreview } from "@/components/announcements/announcements-section";
import { business } from "@/config/business";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: `${business.address.locality} Mali Müşavir | ${business.name}`,
  description: `${business.address.locality} / ${business.address.region}’da ${business.contactPerson}, ${business.legalTitle}. Mali müşavirlik hizmetinin kapsamını görüşmek için iletişime geçin.`,
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ExchangeRatesStrip />
        <ServiceOverview />
        <AboutSection />
        <LatestAnnouncementsPreview />
        <ContactBand />
      </main>
      <SiteFooter />
    </>
  );
}
