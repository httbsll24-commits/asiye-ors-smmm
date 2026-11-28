import { business } from "../config/business.ts";
import type { Verification } from "../lib/content/validation.ts";
import type { PublicationStatus } from "./services.ts";

export type FaqRecord = Readonly<{
  id: string;
  question: string;
  answer: string;
  category: "identity" | "contact" | "preparation";
  serviceIds: readonly string[];
  sortOrder: number;
  verification: Verification;
  lastVerifiedAt: string | null;
  status: PublicationStatus;
  publishedAt: string | null;
}>;

// The six questions were present in the 29 October R2 homepage, accepted as
// Phase 2 on 18 November. Reviewing them does not change the underlying fact dates.
const publication = {
  status: "published",
  publishedAt: "2026-10-29",
  lastVerifiedAt: "2026-11-18",
  serviceIds: [],
} as const;

const guidanceVerification = {
  status: "reported",
  source:
    "docs/reports/FAZ-02-RAPOR.md — R2 genel görüşme önerisi; işletmeye özgü prosedür veya sonuç vaadi değildir",
  reportedAt: "2026-10-29",
} as const satisfies Verification;

export const faqCatalog: readonly FaqRecord[] = [
  {
    ...publication,
    id: "mali-musavir-kimligi",
    question: "Mali müşaviriniz kimdir?",
    answer: `${business.contactPerson}, ${business.legalTitle} unvanıyla hizmet vermektedir.`,
    category: "identity",
    sortOrder: 10,
    verification: business.verification.contactPerson,
  },
  {
    ...publication,
    id: "buro-adresi",
    question: "Büro nerede bulunuyor?",
    answer: business.address.display,
    category: "contact",
    sortOrder: 20,
    verification: business.address.verification,
  },
  {
    ...publication,
    id: "telefonla-iletisim",
    question: "Telefonla nasıl ulaşabilirim?",
    answer: `${business.phone.display} numarasını arayabilirsiniz.`,
    category: "contact",
    sortOrder: 30,
    verification: business.phone.verification,
  },
  {
    ...publication,
    id: "mesleki-deneyim",
    question: "Mesleki deneyim bilgisi nedir?",
    answer: `İşletmenin paylaştığı mesleki deneyim bilgisi ${business.experience.yearsReported} yıldır.`,
    category: "identity",
    sortOrder: 40,
    verification: business.experience.verification,
  },
  {
    ...publication,
    id: "ilk-gorusme",
    question: "İlk görüşmede neler konuşabilirim?",
    answer:
      "İşletmenizin mevcut durumunu, ihtiyaç duyduğunuz desteği ve öncelikli sorularınızı paylaşabilirsiniz.",
    category: "preparation",
    sortOrder: 50,
    verification: guidanceVerification,
  },
  {
    ...publication,
    id: "hizmet-kapsami",
    question: "Hizmetin kapsamını nasıl öğrenebilirim?",
    answer: `Görüşmek istediğiniz konuyu telefonla ileterek ayrıntıları doğrudan ${business.contactPerson} ile konuşabilirsiniz.`,
    category: "preparation",
    sortOrder: 60,
    verification: guidanceVerification,
  },
];
