import type { Verification } from "../lib/content/validation.ts";

export type BusinessProfile = Readonly<{
  name: string;
  legalTitle: string;
  contactPerson: string;
  domain: string;
  siteUrl: string;
  verification: Readonly<{
    name: Verification;
    legalTitle: Verification;
    contactPerson: Verification;
    domain: Verification;
    siteUrl: Verification;
    email: Verification;
    openingHours: Verification;
    socialLinks: Verification;
    geo: Verification;
    mapUrl: Verification;
    postalCode: Verification;
    logo: Verification;
    photos: Verification;
    services: Verification;
  }>;
  phone: Readonly<{
    display: string;
    e164: string;
    verification: Verification;
  }>;
  address: Readonly<{
    display: string;
    locality: string;
    region: string;
    country: "TR";
    postalCode: string | null;
    verification: Verification;
  }>;
  experience: Readonly<{
    yearsReported: number;
    reportedAt: string;
    verification: Verification;
  }>;
  serviceAreas: Readonly<{
    primary: Readonly<{
      locality: string;
      region: string;
      verification: Verification;
    }>;
    secondary: readonly string[];
    secondaryVerification: Verification;
    growthTargets: readonly string[];
    growthTargetsVerification: Verification;
  }>;
  email: string | null;
  openingHours: readonly string[] | null;
  socialLinks: readonly string[];
  geo: Readonly<{ latitude: number; longitude: number }> | null;
  mapUrl: string | null;
  logo: string | null;
  photos: readonly string[];
  whatsapp: Readonly<{
    enabled: boolean;
    verification: Verification;
  }>;
  services: readonly string[];
}>;

const projectReport = {
  status: "reported",
  source: "docs/BUSINESS_PROFILE.md — K1: proje sahibi beyanı",
  reportedAt: "2026-10-28",
} as const satisfies Verification;

const userConfirmation = {
  status: "userConfirmed",
  source: "docs/BUSINESS_PROFILE.md — K2: kullanıcının telefon ve adres doğrulaması",
  confirmedAt: "2026-10-28",
} as const satisfies Verification;

const servicesConfirmation = {
  status: "userConfirmed",
  source: "Kullanıcının 18 Kasım 2026 tarihli sohbette altı hizmet başlığını teyidi; alt kapsam ayrıca netleştirilecektir",
  confirmedAt: "2026-11-18",
} as const satisfies Verification;

const pending = {
  status: "pending",
  source: "docs/BUSINESS_PROFILE.md — eksik bilgi; kullanıcı teyidi bekleniyor",
} as const satisfies Verification;

/**
 * Internal source record for Server Components and content checks.
 * Select public values before passing data to Client Components; verification
 * sources and growth targets are internal editorial metadata.
 */
export const business = {
  name: "Asiye Örs SMMM",
  legalTitle: "Serbest Muhasebeci Mali Müşavir",
  contactPerson: "Asiye Örs",
  domain: "asiyeorssmm.com.tr",
  siteUrl: "https://asiyeorssmm.com.tr",
  verification: {
    name: projectReport,
    legalTitle: projectReport,
    contactPerson: projectReport,
    domain: projectReport,
    siteUrl: projectReport,
    email: pending,
    openingHours: pending,
    socialLinks: pending,
    geo: pending,
    mapUrl: pending,
    postalCode: pending,
    logo: pending,
    photos: pending,
    services: servicesConfirmation,
  },
  phone: {
    display: "0530 976 20 90",
    e164: "+905309762090",
    verification: userConfirmation,
  },
  address: {
    display:
      "Hacıseyitali Mahallesi, 153066. Sokak No:8/6, Seydişehir/Konya",
    locality: "Seydişehir",
    region: "Konya",
    country: "TR",
    postalCode: null,
    verification: userConfirmation,
  },
  experience: {
    yearsReported: 5,
    reportedAt: "2026-10-28",
    verification: projectReport,
  },
  serviceAreas: {
    primary: {
      locality: "Seydişehir",
      region: "Konya",
      verification: projectReport,
    },
    secondary: [],
    secondaryVerification: pending,
    growthTargets: ["Konya", "Seydişehir çevresindeki ilçeler"],
    growthTargetsVerification: {
      status: "pending",
      source:
        "docs/BUSINESS_PROFILE.md — K1: büyüme hedefleri; fiilî hizmet kapsamı doğrulanmadı",
    },
  },
  email: null,
  openingHours: null,
  socialLinks: [],
  geo: null,
  mapUrl: null,
  logo: null,
  photos: [],
  whatsapp: {
    enabled: true,
    verification: {
      status: "userConfirmed",
      source: "docs/BUSINESS_PROFILE.md — K5: 19 Kasım 2026 kullanıcı yanıtıyla mevcut telefona WhatsApp yönlendirmesi kullanım onayı; bağımsız hesap doğrulaması değildir",
      confirmedAt: "2026-11-19",
    },
  },
  services: [
    "genel-muhasebe",
    "defter-tutma",
    "beyanname-islemleri",
    "vergi-surecleri",
    "sirket-islemleri",
    "e-donusum",
  ],
} as const satisfies BusinessProfile;
