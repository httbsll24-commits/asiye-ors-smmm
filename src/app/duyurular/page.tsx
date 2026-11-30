import type { Metadata } from "next";
import { InteriorPage } from "@/components/content/interior-page";
import { AnnouncementsSection } from "@/components/announcements/announcements-section";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: `Resmî Duyurular | ${business.name}`,
  description: "Gelir İdaresi Başkanlığı ve Sosyal Güvenlik Kurumu duyurularını tarihleri ve resmî kaynaklarıyla takip edin.",
  alternates: { canonical: "/duyurular" },
};

export default function AnnouncementsPage() {
  return (
    <InteriorPage pathname="/duyurular" eyebrow="GİB VE SGK" title="Resmî duyurular" description="Gelir İdaresi Başkanlığı ve Sosyal Güvenlik Kurumu tarafından yayımlanan son duyurular." breadcrumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Duyurular" }]}>
      <AnnouncementsSection />
    </InteriorPage>
  );
}
