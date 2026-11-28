import type { BusinessProfile } from "../../config/business.ts";

export type Verification =
  | Readonly<{
      status: "userConfirmed" | "officiallyVerified";
      source: string;
      confirmedAt: string;
    }>
  | Readonly<{
      status: "reported";
      source: string;
      reportedAt: string;
    }>
  | Readonly<{
      status: "pending";
      source: string;
    }>;

export type ContentPublication = Readonly<{
  status: "draft" | "inReview" | "published" | "archived";
  verification: Verification;
  publishedAt: string;
}>;

export function isValidSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000-")) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function isValidVerification(verification: Verification): boolean {
  if (!verification.source.trim()) return false;

  switch (verification.status) {
    case "pending":
      return true;
    case "reported":
      return isValidIsoDate(verification.reportedAt);
    case "userConfirmed":
    case "officiallyVerified":
      return isValidIsoDate(verification.confirmedAt);
    default:
      return false;
  }
}

/** Reported profile facts may be used as beyan; pending claims stay private. */
export function isVerificationPublishable(verification: Verification): boolean {
  return verification.status !== "pending" && isValidVerification(verification);
}

export function getPublishableValue<T>(
  value: T | null | undefined,
  verification: Verification,
): T | null {
  return value != null && isVerificationPublishable(verification) ? value : null;
}

/** Supply the build's Europe/Istanbul calendar date; never infer it from the host. */
export function isContentPublishable(
  content: ContentPublication,
  currentDate: string,
): boolean {
  return (
    content.status === "published" &&
    isVerificationPublishable(content.verification) &&
    isValidIsoDate(content.publishedAt) &&
    isValidIsoDate(currentDate) &&
    content.publishedAt <= currentDate
  );
}

function isConfirmed(verification: Verification): boolean {
  return (
    (verification.status === "userConfirmed" ||
      verification.status === "officiallyVerified") &&
    isValidVerification(verification)
  );
}

function isHttpsUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

/** Validate the typed editorial record; this does not verify ownership or reality. */
export function validateBusinessProfile(profile: BusinessProfile): readonly string[] {
  const issues: string[] = [];
  const requiredText = {
    name: profile.name,
    legalTitle: profile.legalTitle,
    contactPerson: profile.contactPerson,
    "address.display": profile.address.display,
    "address.locality": profile.address.locality,
    "address.region": profile.address.region,
    "serviceAreas.primary.locality": profile.serviceAreas.primary.locality,
    "serviceAreas.primary.region": profile.serviceAreas.primary.region,
  };

  for (const [field, value] of Object.entries(requiredText)) {
    if (!value.trim()) issues.push(`${field}: boş bırakılamaz.`);
  }

  const verifications = {
    ...profile.verification,
    phone: profile.phone.verification,
    address: profile.address.verification,
    experience: profile.experience.verification,
    "serviceAreas.primary": profile.serviceAreas.primary.verification,
    "serviceAreas.secondary": profile.serviceAreas.secondaryVerification,
    "serviceAreas.growthTargets": profile.serviceAreas.growthTargetsVerification,
    whatsapp: profile.whatsapp.verification,
  };

  for (const [field, verification] of Object.entries(verifications)) {
    if (!isValidVerification(verification)) {
      issues.push(`${field}.verification: kaynak ve durum tarihi geçerli olmalıdır.`);
    }
  }

  if (!/^0[1-9]\d{2} \d{3} \d{2} \d{2}$/.test(profile.phone.display)) {
    issues.push("phone.display: geçerli Türkiye telefon biçimi bekleniyor.");
  }

  if (
    !/^\+90[1-9]\d{9}$/.test(profile.phone.e164) ||
    profile.phone.e164 !== `+90${profile.phone.display.replaceAll(" ", "").slice(1)}`
  ) {
    issues.push("phone.e164: görünen telefonla aynı Türkiye numarası olmalıdır.");
  }

  if (!isConfirmed(profile.phone.verification)) {
    issues.push("phone.verification: telefon kullanıcı veya resmî kaynak teyidi gerektirir.");
  }

  if (!isConfirmed(profile.address.verification)) {
    issues.push("address.verification: adres kullanıcı veya resmî kaynak teyidi gerektirir.");
  }

  if (
    profile.address.country !== "TR" ||
    !profile.address.display.includes(profile.address.locality) ||
    !profile.address.display.includes(profile.address.region)
  ) {
    issues.push("address: görünen adres ile ilçe, il ve ülke bileşenleri tutarlı olmalıdır.");
  }

  if (
    profile.address.postalCode !== null &&
    (!/^\d{5}$/.test(profile.address.postalCode) ||
      !isConfirmed(profile.verification.postalCode))
  ) {
    issues.push("address.postalCode: beş haneli ve ayrıca teyit edilmiş olmalıdır.");
  }

  if (
    !/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(
      profile.domain,
    )
  ) {
    issues.push("domain: geçerli küçük harfli bir alan adı olmalıdır.");
  }

  try {
    const url = new URL(profile.siteUrl);
    if (
      !isHttpsUrl(profile.siteUrl) ||
      url.hostname !== profile.domain ||
      url.port ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    ) {
      issues.push("siteUrl: hedef alan adının HTTPS kök adresi olmalıdır.");
    }
  } catch {
    issues.push("siteUrl: geçerli bir HTTPS adresi olmalıdır.");
  }

  if (
    !Number.isInteger(profile.experience.yearsReported) ||
    profile.experience.yearsReported < 0 ||
    !isValidIsoDate(profile.experience.reportedAt) ||
    profile.experience.verification.status !== "reported" ||
    profile.experience.verification.reportedAt !== profile.experience.reportedAt
  ) {
    issues.push("experience: süre, gerçek beyan tarihi ve doğrulama kaydı tutarlı olmalıdır.");
  }

  if (
    profile.serviceAreas.secondary.length > 0 &&
    !isConfirmed(profile.serviceAreas.secondaryVerification)
  ) {
    issues.push("serviceAreas.secondary: ikincil hizmet bölgeleri ayrıca teyit edilmelidir.");
  }

  if (profile.whatsapp.enabled && !isConfirmed(profile.whatsapp.verification)) {
    issues.push("whatsapp: teyit edilmemiş kanal etkinleştirilemez.");
  }

  if (profile.services.length > 0 && !isConfirmed(profile.verification.services)) {
    issues.push("services: hizmet listesi işletme tarafından teyit edilmelidir.");
  }

  if (profile.email !== null && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
    issues.push("email: geçerli e-posta biçimi bekleniyor.");
  }

  if (profile.mapUrl !== null && !isHttpsUrl(profile.mapUrl)) {
    issues.push("mapUrl: HTTPS bağlantısı olmalıdır.");
  }

  if (
    profile.geo !== null &&
    (!Number.isFinite(profile.geo.latitude) ||
      !Number.isFinite(profile.geo.longitude) ||
      Math.abs(profile.geo.latitude) > 90 ||
      Math.abs(profile.geo.longitude) > 180)
  ) {
    issues.push("geo: geçerli enlem ve boylam bekleniyor.");
  }

  return issues;
}

export function assertBusinessProfile(profile: BusinessProfile): void {
  const issues = validateBusinessProfile(profile);
  if (issues.length > 0) {
    throw new Error(`İşletme profili doğrulanamadı:\n${issues.join("\n")}`);
  }
}
