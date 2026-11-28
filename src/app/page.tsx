import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero, ServiceOverview, AboutSection, WhyUsSection, ProcessSection, ContactBand, FaqSection, ContactSummary } from "@/components/sections/home/home-sections";
import { ExchangeRatesStrip, QuickInformation, UpcomingInformation } from "@/components/sections/home/information-areas";
import { business } from "@/config/business";

export const metadata: Metadata = {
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
        <QuickInformation />
        <UpcomingInformation />
        <ServiceOverview />
        <AboutSection />
        <WhyUsSection />
        <ProcessSection />
        <ContactBand />
        <FaqSection />
        <ContactSummary />
      </main>
      <SiteFooter />
    </>
  );
}
