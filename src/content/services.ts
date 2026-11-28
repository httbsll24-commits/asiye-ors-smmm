import { business } from "../config/business.ts";
import type { Verification } from "../lib/content/validation.ts";

export type PublicationStatus = "draft" | "inReview" | "published" | "archived";

export type ServiceRecord = Readonly<{
  id: string;
  slug: string;
  title: string;
  summary: string;
  intro: string;
  audience: readonly string[];
  scopeItems: readonly string[];
  processSteps: readonly Readonly<{ title: string; description: string }>[];
  requiredDocuments: readonly string[];
  faqIds: readonly string[];
  relatedServiceIds: readonly string[];
  seo: Readonly<{ title: string; description: string }>;
  status: PublicationStatus;
  verification: Verification;
  publishedAt: string | null;
}>;

function confirmedService(id: string, title: string, summary: string): ServiceRecord {
  return {
    id,
    slug: id,
    title,
    summary,
    intro: `${title} hizmetiyle ilgili ihtiyaçlarınızı Asiye Örs ile görüşebilirsiniz. Hizmetin ayrıntıları ve kapsamı görüşmede netleştirilir.`,
    audience: ["Bu konuda ihtiyaçlarını ve hizmetin kapsamını görüşmek isteyen işletmeler."],
    scopeItems: ["Hizmet kapsamı, ihtiyaçlarınız doğrultusunda doğrudan görüşülerek netleştirilir."],
    processSteps: [{ title: "İhtiyacınızı paylaşın", description: "İşletmenizin durumunu ve görüşmek istediğiniz konuları paylaşarak hizmetin ayrıntılarını öğrenin." }],
    requiredDocuments: [],
    faqIds: ["ilk-gorusme", "hizmet-kapsami"],
    relatedServiceIds: [],
    seo: { title: `${title} | ${business.name}`, description: summary },
    status: "published",
    verification: {
      status: "userConfirmed",
      source: "Kullanıcının 18 Kasım 2026 tarihli sohbette hizmet başlığını teyidi; alt kapsam ayrıca netleştirilecektir",
      confirmedAt: "2026-11-18",
    },
    publishedAt: "2026-11-18",
  };
}

/** Only service names confirmed by the user are published; detailed scope is not inferred. */
export const serviceCatalog: readonly ServiceRecord[] = [
  confirmedService(
    "genel-muhasebe",
    "Genel Muhasebe",
    "Muhasebe ihtiyaçlarınızı ve hizmet kapsamını görüşün.",
  ),
  confirmedService(
    "defter-tutma",
    "Defter Tutma",
    "İşletmenizin kayıt düzenine ilişkin kapsamı konuşun.",
  ),
  confirmedService(
    "beyanname-islemleri",
    "Beyanname İşlemleri",
    "İhtiyacınız olan desteğin ayrıntılarını sorun.",
  ),
  confirmedService(
    "vergi-surecleri",
    "Vergi Süreçleri",
    "Vergiye ilişkin sorularınız ve destek kapsamı için görüşün.",
  ),
  confirmedService(
    "sirket-islemleri",
    "Şirket İşlemleri",
    "İşletmenizin planları ve destek ihtiyacını paylaşın.",
  ),
  confirmedService(
    "e-donusum",
    "E-Dönüşüm",
    "E-belge ihtiyaçlarınız için kapsamı değerlendirin.",
  ),
];
