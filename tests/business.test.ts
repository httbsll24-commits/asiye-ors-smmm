import assert from "node:assert/strict";
import test from "node:test";
import { business, type BusinessProfile } from "../src/config/business.ts";
import {
  assertBusinessProfile,
  getPublishableValue,
  isContentPublishable,
  isValidIsoDate,
  isValidSlug,
  isVerificationPublishable,
  validateBusinessProfile,
  type ContentPublication,
  type Verification,
} from "../src/lib/content/validation.ts";

test("merkezi kayıt kullanıcının teyit ettiği iletişim bilgilerini korur", () => {
  assert.doesNotThrow(() => assertBusinessProfile(business));
  assert.equal(business.name, "Asiye Örs SMMM");
  assert.equal(business.phone.display, "0530 976 20 90");
  assert.equal(business.phone.e164, "+905309762090");
  assert.equal(business.phone.verification.status, "userConfirmed");
  assert.equal(business.phone.verification.confirmedAt, "2026-10-28");
  assert.equal(
    business.address.display,
    "Hacıseyitali Mahallesi, 153066. Sokak No:8/6, Seydişehir/Konya",
  );
  assert.equal(business.address.verification.status, "userConfirmed");
  assert.equal(business.experience.yearsReported, 5);
  assert.equal(business.experience.reportedAt, "2026-10-28");
  assert.equal(business.whatsapp.enabled, true);
  assert.equal(business.whatsapp.verification.status, "userConfirmed");
  assert.equal(business.whatsapp.verification.confirmedAt, "2026-11-19");
});

test("eksik bilgiler veya büyüme hedefleri doğrulanmış hizmete dönüşmez", () => {
  assert.equal(business.email, null);
  assert.equal(business.geo, null);
  assert.equal(business.address.postalCode, null);
  assert.equal(business.services.length, 6);
  assert.equal(business.verification.services.status, "userConfirmed");
  assert.equal(business.verification.services.confirmedAt, "2026-11-18");
  assert.deepEqual(business.serviceAreas.secondary, []);
  assert.equal(
    getPublishableValue(
      business.serviceAreas.growthTargets,
      business.serviceAreas.growthTargetsVerification,
    ),
    null,
  );
  assert.equal(
    getPublishableValue("taslak@example.com", business.verification.email),
    null,
  );
  assert.equal(
    getPublishableValue(business.phone.display, business.phone.verification),
    "0530 976 20 90",
  );
});

test("farklı numaraya giden veya teyidi kaldırılmış telefon reddedilir", () => {
  const mismatchedPhone: BusinessProfile = {
    ...business,
    phone: { ...business.phone, e164: "+905309762091" },
  };
  assert.throws(() => assertBusinessProfile(mismatchedPhone), /phone\.e164/);

  const pendingPhone: BusinessProfile = {
    ...business,
    phone: {
      ...business.phone,
      verification: { status: "pending", source: "Yeni teyit bekleniyor" },
    },
  };
  assert.throws(() => assertBusinessProfile(pendingPhone), /phone\.verification/);
});

test("yanlış alan adı, adres bileşeni veya beyan tarihi yayın kontrolünü geçmez", () => {
  assert.throws(
    () => assertBusinessProfile({ ...business, siteUrl: "https://example.com" }),
    /siteUrl/,
  );
  assert.throws(
    () =>
      assertBusinessProfile({
        ...business,
        address: { ...business.address, locality: "Meram" },
      }),
    /address/,
  );
  assert.throws(
    () =>
      assertBusinessProfile({
        ...business,
        experience: { ...business.experience, reportedAt: "2026-02-30" },
      }),
    /experience/,
  );
});

test("telefon teyidi WhatsApp veya ikincil bölge teyidi yerine geçmez", () => {
  assert.throws(
    () =>
      assertBusinessProfile({
        ...business,
        whatsapp: {
          enabled: true,
          verification: { status: "pending", source: "Yalnız telefon teyidi var; kanal kullanım onayı yok" },
        },
      }),
    /whatsapp/,
  );
  assert.throws(
    () =>
      assertBusinessProfile({
        ...business,
        serviceAreas: { ...business.serviceAreas, secondary: ["Konya"] },
      }),
    /serviceAreas\.secondary/,
  );
});

test("kaynağı veya tarihi olmayan teyit yayınlanabilir kabul edilmez", () => {
  const missingSource: Verification = {
    status: "userConfirmed",
    source: " ",
    confirmedAt: "2026-10-28",
  };
  const invalidDate: Verification = {
    status: "reported",
    source: "Proje sahibi beyanı",
    reportedAt: "2026-13-01",
  };
  assert.equal(isVerificationPublishable(missingSource), false);
  assert.equal(isVerificationPublishable(invalidDate), false);
  assert.equal(
    validateBusinessProfile({
      ...business,
      verification: { ...business.verification, name: missingSource },
    }).length > 0,
    true,
  );
});

test("slug denetimi yol geçişi, Türkçe URL ve belirsiz ayraçları reddeder", () => {
  assert.equal(isValidSlug("e-fatura-ve-e-donusum"), true);
  assert.equal(isValidSlug("2026-duyurusu"), true);
  for (const slug of ["", "../iletisim", "a/b", "şirket", "A-B", "a--b", "-a", "a-"]) {
    assert.equal(isValidSlug(slug), false, slug);
  }
});

test("takvim tarihi denetimi taşan günleri ve artık yıl hatalarını reddeder", () => {
  assert.equal(isValidIsoDate("2024-02-29"), true);
  assert.equal(isValidIsoDate("2026-10-28"), true);
  for (const date of ["2026-02-29", "2026-04-31", "2026-13-01", "2026-1-01", "0000-01-01"]) {
    assert.equal(isValidIsoDate(date), false, date);
  }
});

test("taslak, gelecek tarihli ve teyit bekleyen içerikler yayın listesine girmez", () => {
  const content: ContentPublication = {
    status: "published",
    verification: business.phone.verification,
    publishedAt: "2026-10-28",
  };
  assert.equal(isContentPublishable(content, "2026-10-28"), true);
  assert.equal(isContentPublishable(content, "2026-10-27"), false);
  assert.equal(isContentPublishable({ ...content, status: "draft" }, "2026-10-28"), false);
  assert.equal(isContentPublishable({ ...content, status: "archived" }, "2026-10-28"), false);
  assert.equal(
    isContentPublishable(
      { ...content, verification: { status: "pending", source: "Teyit bekleniyor" } },
      "2026-10-28",
    ),
    false,
  );
  assert.equal(isContentPublishable(content, "2026-02-30"), false);
});
