import { business, type BusinessProfile } from "../../config/business.ts";
import { faqCatalog, type FaqRecord } from "../../content/faqs.ts";
import { serviceCatalog, type ServiceRecord } from "../../content/services.ts";
import {
  isValidIsoDate,
  isValidSlug,
  isValidVerification,
  isVerificationPublishable,
  type Verification,
} from "./validation.ts";

export function getIstanbulDate(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

function verificationDate(verification: Verification): string | null {
  if (verification.status === "reported") return verification.reportedAt;
  if (verification.status === "pending") return null;
  return verification.confirmedAt;
}

function isConfirmedByDate(verification: Verification, currentDate: string): boolean {
  return (
    (verification.status === "userConfirmed" ||
      verification.status === "officiallyVerified") &&
    isValidVerification(verification) &&
    verification.confirmedAt <= currentDate
  );
}

function hasText(value: string): boolean {
  return value.trim().length > 0;
}

function hasTextItems(items: readonly string[]): boolean {
  return items.length > 0 && items.every(hasText);
}

function isServiceComplete(service: ServiceRecord): boolean {
  return (
    isValidSlug(service.id) &&
    isValidSlug(service.slug) &&
    [service.title, service.summary, service.intro, service.seo.title, service.seo.description].every(hasText) &&
    hasTextItems(service.audience) &&
    hasTextItems(service.scopeItems) &&
    service.processSteps.length > 0 &&
    service.processSteps.every((step) => hasText(step.title) && hasText(step.description)) &&
    service.requiredDocuments.every(hasText)
  );
}

function isFaqComplete(faq: FaqRecord): boolean {
  return (
    isValidSlug(faq.id) &&
    hasText(faq.question) &&
    hasText(faq.answer) &&
    Number.isInteger(faq.sortOrder) &&
    faq.sortOrder >= 0 &&
    faq.lastVerifiedAt !== null &&
    isValidIsoDate(faq.lastVerifiedAt)
  );
}

/** A reported claim alone can never activate a service, even if marked published. */
export function isServicePublishable(
  service: ServiceRecord,
  profile: BusinessProfile,
  currentDate: string = getIstanbulDate(),
): boolean {
  return (
    isValidIsoDate(currentDate) &&
    service.status === "published" &&
    service.publishedAt !== null &&
    isValidIsoDate(service.publishedAt) &&
    service.publishedAt <= currentDate &&
    isConfirmedByDate(service.verification, currentDate) &&
    isConfirmedByDate(profile.verification.services, currentDate) &&
    profile.services.includes(service.id) &&
    isServiceComplete(service)
  );
}

export function filterPublishedServices(
  services: readonly ServiceRecord[],
  profile: BusinessProfile,
  currentDate: string = getIstanbulDate(),
): readonly ServiceRecord[] {
  return services.filter((service) => isServicePublishable(service, profile, currentDate));
}

export function filterPublishedFaqs(
  faqs: readonly FaqRecord[],
  services: readonly ServiceRecord[],
  profile: BusinessProfile,
  currentDate: string = getIstanbulDate(),
): readonly FaqRecord[] {
  if (!isValidIsoDate(currentDate)) return [];
  const publishedServiceIds = new Set(
    filterPublishedServices(services, profile, currentDate).map((service) => service.id),
  );

  return faqs
    .filter((faq) => {
      const sourceDate = verificationDate(faq.verification);
      return (
        faq.status === "published" &&
        faq.publishedAt !== null &&
        isValidIsoDate(faq.publishedAt) &&
        faq.publishedAt <= currentDate &&
        isVerificationPublishable(faq.verification) &&
        sourceDate !== null &&
        sourceDate <= currentDate &&
        isFaqComplete(faq) &&
        faq.serviceIds.every((id) => publishedServiceIds.has(id))
      );
    })
    .toSorted((left, right) => left.sortOrder - right.sortOrder || left.id.localeCompare(right.id, "tr"));
}

export function getPublishedServices(currentDate?: string): readonly ServiceRecord[] {
  return filterPublishedServices(serviceCatalog, business, currentDate);
}

export function getPublishedServiceBySlug(
  slug: string,
  currentDate?: string,
): ServiceRecord | undefined {
  if (!isValidSlug(slug)) return undefined;
  return getPublishedServices(currentDate).find((service) => service.slug === slug);
}

export function getPublishedFaqs(currentDate?: string): readonly FaqRecord[] {
  return filterPublishedFaqs(faqCatalog, serviceCatalog, business, currentDate);
}

export function getServiceFaqs(
  service: ServiceRecord,
  currentDate?: string,
): readonly FaqRecord[] {
  if (!isServicePublishable(service, business, currentDate)) return [];
  const faqs = new Map(getPublishedFaqs(currentDate).map((faq) => [faq.id, faq]));
  return service.faqIds.flatMap((id) => {
    const faq = faqs.get(id);
    return faq ? [faq] : [];
  });
}

export function getRelatedServices(
  service: ServiceRecord,
  currentDate?: string,
): readonly ServiceRecord[] {
  if (!isServicePublishable(service, business, currentDate)) return [];
  const services = new Map(getPublishedServices(currentDate).map((item) => [item.id, item]));
  return service.relatedServiceIds.flatMap((id) => {
    const related = services.get(id);
    return related ? [related] : [];
  });
}

export function getServiceStaticParams(currentDate?: string): Readonly<{ slug: string }>[] {
  // A fresh Next.js-compatible array; catalog records and individual DTOs are readonly.
  return getPublishedServices(currentDate).map((service) => ({ slug: service.slug }));
}

export function validateContentCatalog(
  services: readonly ServiceRecord[],
  faqs: readonly FaqRecord[],
): readonly string[] {
  const issues: string[] = [];
  const serviceIds = new Set<string>();
  const serviceSlugs = new Set<string>();
  const faqIds = new Set<string>();

  for (const service of services) {
    if (serviceIds.has(service.id)) issues.push(`service.id: yinelenen kimlik ${service.id}`);
    if (serviceSlugs.has(service.slug)) issues.push(`service.slug: yinelenen slug ${service.slug}`);
    serviceIds.add(service.id);
    serviceSlugs.add(service.slug);
    if (!isValidSlug(service.id) || !isValidSlug(service.slug) || !hasText(service.title)) {
      issues.push(`service ${service.id}: kimlik, slug ve başlık geçerli olmalıdır.`);
    }
    if (!isValidVerification(service.verification)) {
      issues.push(`service ${service.id}.verification: kaynak veya tarih geçersiz.`);
    }
    if (service.publishedAt !== null && !isValidIsoDate(service.publishedAt)) {
      issues.push(`service ${service.id}.publishedAt: geçersiz tarih.`);
    }
    if (
      service.status === "published" &&
      (!isServiceComplete(service) ||
        service.publishedAt === null ||
        !isValidIsoDate(service.publishedAt) ||
        !["userConfirmed", "officiallyVerified"].includes(service.verification.status))
    ) {
      issues.push(`service ${service.id}: published kayıt için açık teyit ve tam içerik gereklidir.`);
    }
  }

  for (const faq of faqs) {
    if (faqIds.has(faq.id)) issues.push(`faq.id: yinelenen kimlik ${faq.id}`);
    faqIds.add(faq.id);
    if (!isValidSlug(faq.id)) issues.push(`faq ${faq.id}: geçersiz kimlik.`);
    if (!isValidVerification(faq.verification)) {
      issues.push(`faq ${faq.id}.verification: kaynak veya tarih geçersiz.`);
    }
    if (faq.publishedAt !== null && !isValidIsoDate(faq.publishedAt)) {
      issues.push(`faq ${faq.id}.publishedAt: geçersiz tarih.`);
    }
    if (faq.lastVerifiedAt !== null && !isValidIsoDate(faq.lastVerifiedAt)) {
      issues.push(`faq ${faq.id}.lastVerifiedAt: geçersiz tarih.`);
    }
    if (
      faq.status === "published" &&
      (!isFaqComplete(faq) ||
        faq.publishedAt === null ||
        !isValidIsoDate(faq.publishedAt) ||
        !isVerificationPublishable(faq.verification))
    ) {
      issues.push(`faq ${faq.id}: published kayıt için kaynak ve tam içerik gereklidir.`);
    }
  }

  const serviceById = new Map(services.map((service) => [service.id, service]));
  const faqById = new Map(faqs.map((faq) => [faq.id, faq]));

  function checkReferences(
    owner: string,
    references: readonly string[],
    validIds: ReadonlySet<string>,
  ) {
    if (new Set(references).size !== references.length) {
      issues.push(`${owner}: yinelenen ilişki.`);
    }
    for (const id of references) {
      if (!validIds.has(id)) issues.push(`${owner}: bulunamayan ilişki ${id}`);
    }
  }

  for (const service of services) {
    checkReferences(`service ${service.id}.faqIds`, service.faqIds, faqIds);
    checkReferences(`service ${service.id}.relatedServiceIds`, service.relatedServiceIds, serviceIds);
    if (service.relatedServiceIds.includes(service.id)) {
      issues.push(`service ${service.id}: kendisine ilişkili hizmet olarak bağlanamaz.`);
    }
    if (service.status === "published") {
      for (const id of service.faqIds) {
        if (faqById.has(id) && faqById.get(id)?.status !== "published") {
          issues.push(`service ${service.id}.faqIds: yayımlanmamış SSS ${id}`);
        }
      }
      for (const id of service.relatedServiceIds) {
        if (serviceById.has(id) && serviceById.get(id)?.status !== "published") {
          issues.push(`service ${service.id}.relatedServiceIds: yayımlanmamış hizmet ${id}`);
        }
      }
    }
  }

  for (const faq of faqs) {
    checkReferences(`faq ${faq.id}.serviceIds`, faq.serviceIds, serviceIds);
    if (faq.status === "published") {
      for (const id of faq.serviceIds) {
        if (serviceById.has(id) && serviceById.get(id)?.status !== "published") {
          issues.push(`faq ${faq.id}.serviceIds: yayımlanmamış hizmet ${id}`);
        }
      }
    }
  }

  return issues;
}

export function assertContentCatalog(
  services: readonly ServiceRecord[],
  faqs: readonly FaqRecord[],
): void {
  const issues = validateContentCatalog(services, faqs);
  if (issues.length > 0) {
    throw new Error(`İçerik kataloğu doğrulanamadı:\n${issues.join("\n")}`);
  }
}

assertContentCatalog(serviceCatalog, faqCatalog);
