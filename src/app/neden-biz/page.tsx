import type { Metadata } from "next";
import { InteriorPage } from "@/components/content/interior-page";
import { ProcessSection, WhyUsSection } from "@/components/sections/home/home-sections";
import { business } from "@/config/business";
import styles from "@/components/sections/home/homepage-summary.module.css";

export const metadata: Metadata = {
  title: `Neden Biz? | ${business.name}`,
  description: `${business.contactPerson} ile doğrudan iletişim, mesleki bilgiler ve ilk görüşmeye başlama adımları.`,
  alternates: { canonical: "/neden-biz" },
};

export default function WhyUsPage() {
  return (
    <InteriorPage
      pathname="/neden-biz"
      title="İhtiyaçlarınızı doğrudan konuşalım."
      eyebrow="NEDEN BİZ?"
      description={`${business.address.locality} / ${business.address.region}’da mali müşavirlik ihtiyaçlarınız için ${business.contactPerson} ile görüşebilirsiniz.`}
      breadcrumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Neden Biz" }]}
      contained={false}
    >
      <div className={styles.details}>
        <WhyUsSection />
        <ProcessSection />
      </div>
    </InteriorPage>
  );
}
