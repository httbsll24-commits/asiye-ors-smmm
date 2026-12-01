import assert from "node:assert/strict";
import test from "node:test";
import { business, type BusinessProfile } from "../src/config/business.ts";
import { faqCatalog, type FaqRecord } from "../src/content/faqs.ts";
import { serviceCatalog, type ServiceRecord } from "../src/content/services.ts";
import {
  assertContentCatalog,
  filterPublishedFaqs,
  filterPublishedServices,
  getIstanbulDate,
  getPublishedFaqs,
  getPublishedServiceBySlug,
  getPublishedServices,
  getRelatedServices,
  getServiceFaqs,
  getServiceStaticParams,
  isServicePublishable,
  validateContentCatalog,
} from "../src/lib/content/catalog.ts";
import type { Verification } from "../src/lib/content/validation.ts";

const today = "2026-11-18";
const confirmation = {
  status: "userConfirmed",
  source: "TEST FİKSTÜRÜ: gerçek işletme hizmeti veya kullanıcı onayı değildir",
  confirmedAt: today,
} as const satisfies Verification;

const fixtureService: ServiceRecord = {
  id: "sentetik-hizmet",
  slug: "sentetik-hizmet",
  title: "Sentetik hizmet",
  summary: "Yalnız test içinde kullanılan kapsam özeti.",
  intro: "Bu kayıt gerçek katalogda yayımlanmaz.",
  audience: ["Sentetik test hedefi"],
  scopeItems: ["Teyitli kapsam örneği"],
  processSteps: [{ title: "Görüşme", description: "Test sürecinin kapsamını görüşme." }],
  requiredDocuments: [],
  faqIds: ["ilk-gorusme"],
  relatedServiceIds: [],
  seo: { title: "Sentetik test başlığı", description: "Sentetik test açıklaması" },
  status: "published",
  verification: confirmation,
  publishedAt: today,
};

const fixtureProfile: BusinessProfile = {
  ...business,
  services: [fixtureService.id],
  verification: { ...business.verification, services: confirmation },
};

test("kullanıcının teyit ettiği altı hizmet doğrulama tarihinden itibaren yayımlanır", () => {
  assert.equal(serviceCatalog.length, 6);
  assert.equal(serviceCatalog.every((service) => service.status === "published"), true);
  assert.equal(serviceCatalog.every((service) => service.verification.status === "userConfirmed"), true);
  assert.equal(serviceCatalog.every((service) => service.publishedAt === today), true);
  assert.deepEqual(validateContentCatalog(serviceCatalog, faqCatalog), []);
  assert.deepEqual(getPublishedServices(today).map((service) => service.id), [...business.services]);
  assert.deepEqual(getServiceStaticParams(today).map((service) => service.slug), [...business.services]);
  assert.deepEqual(getPublishedServices("2026-11-17"), []);
});

test("onaylı slug hizmeti açar; olmayan veya geçersiz slug açılmaz", () => {
  for (const service of serviceCatalog) {
    assert.equal(getPublishedServiceBySlug(service.slug, today)?.id, service.id);
    assert.equal(getPublishedServiceBySlug(service.slug, "2026-11-17"), undefined);
    assert.deepEqual(
      new Set(getServiceFaqs(service, today).map((faq) => faq.id)),
      new Set(service.faqIds),
    );
    assert.equal(service.faqIds.includes("ilk-gorusme"), true);
    assert.equal(service.faqIds.includes("hizmet-kapsami"), true);
    assert.deepEqual(getRelatedServices(service, today), []);
  }
  assert.equal(getPublishedServiceBySlug("olmayan-hizmet", today), undefined);
  assert.equal(getPublishedServiceBySlug("../iletisim", today), undefined);
});

test("tam içerik ancak hizmete özel ve merkezi teyitle yayınlanabilir", () => {
  assert.equal(isServicePublishable(fixtureService, fixtureProfile, today), true);
  assert.deepEqual(
    filterPublishedServices([fixtureService], fixtureProfile, today).map((service) => service.slug),
    [fixtureService.slug],
  );
  assert.doesNotThrow(() => assertContentCatalog([fixtureService], faqCatalog));
});

test("pending veya yalnız reported hizmet yayımlandı işaretiyle etkinleşmez", () => {
  for (const verification of [
    { status: "pending", source: "Teyit bekleniyor" },
    { status: "reported", source: "Doğrulanmamış iddia", reportedAt: today },
  ] as const satisfies readonly Verification[]) {
    assert.equal(
      isServicePublishable({ ...fixtureService, verification }, fixtureProfile, today),
      false,
    );
  }
  for (const status of ["draft", "inReview", "archived"] as const) {
    assert.equal(isServicePublishable({ ...fixtureService, status }, fixtureProfile, today), false);
  }
});

test("yalnız tek tarafı teyitli veya yanlış merkezi kimlikli hizmet gizlenir", () => {
  assert.equal(isServicePublishable(fixtureService, business, today), false);
  assert.equal(
    isServicePublishable(fixtureService, { ...fixtureProfile, services: ["baska-hizmet"] }, today),
    false,
  );
  assert.equal(
    isServicePublishable(
      fixtureService,
      {
        ...fixtureProfile,
        verification: {
          ...fixtureProfile.verification,
          services: { status: "reported", source: "Kapsam teyit edilmedi", reportedAt: today },
        },
      },
      today,
    ),
    false,
  );
});

test("eksik kapsam, hedef kitle, süreç veya SEO ile hizmet açılmaz", () => {
  const incomplete: readonly ServiceRecord[] = [
    { ...fixtureService, summary: " " },
    { ...fixtureService, audience: [] },
    { ...fixtureService, scopeItems: [] },
    { ...fixtureService, processSteps: [] },
    { ...fixtureService, seo: { ...fixtureService.seo, description: "" } },
  ];
  for (const service of incomplete) {
    assert.equal(isServicePublishable(service, fixtureProfile, today), false);
    assert.throws(() => assertContentCatalog([service], faqCatalog), /tam içerik/);
  }
});

test("gelecek yayın, teyit veya geçersiz takvim tarihi hizmeti gizler", () => {
  assert.equal(
    isServicePublishable({ ...fixtureService, publishedAt: "2026-11-19" }, fixtureProfile, today),
    false,
  );
  assert.equal(
    isServicePublishable(
      { ...fixtureService, verification: { ...confirmation, confirmedAt: "2026-11-19" } },
      fixtureProfile,
      today,
    ),
    false,
  );
  assert.equal(
    isServicePublishable({ ...fixtureService, publishedAt: "2026-02-30" }, fixtureProfile, today),
    false,
  );
  assert.equal(isServicePublishable(fixtureService, fixtureProfile, "2026-02-30"), false);
});

test("kimlik ve slug çakışmaları yayın derlemesini durdurabilir", () => {
  const draft = serviceCatalog[0];
  assert.throws(() => assertContentCatalog([draft, draft], faqCatalog), /service\.id/);
  assert.throws(
    () => assertContentCatalog([draft, { ...draft, id: "farkli-kimlik" }], faqCatalog),
    /service\.slug/,
  );
  assert.throws(() => assertContentCatalog(serviceCatalog, [...faqCatalog, faqCatalog[0]]), /faq\.id/);
});

test("SSS ve hizmet ilişkileri kayıp veya yayımlanmamış hedefe gidemez", () => {
  assert.throws(
    () => assertContentCatalog([{ ...serviceCatalog[0], faqIds: ["kayip-sss"] }], faqCatalog),
    /bulunamayan ilişki kayip-sss/,
  );
  assert.throws(
    () => assertContentCatalog([{ ...serviceCatalog[0], relatedServiceIds: ["kayip-hizmet"] }], faqCatalog),
    /bulunamayan ilişki kayip-hizmet/,
  );
  assert.throws(
    () => assertContentCatalog(serviceCatalog, [{ ...faqCatalog[0], serviceIds: ["kayip-hizmet"] }]),
    /bulunamayan ilişki kayip-hizmet/,
  );
  assert.throws(
    () =>
      assertContentCatalog([fixtureService], faqCatalog.map((faq) =>
        faq.id === "ilk-gorusme" ? { ...faq, status: "draft" } : faq,
      )),
    /yayımlanmamış SSS/,
  );
});

test("SSS tek kaynaktan olguları ve kaynak tarihlerini korur", () => {
  const published = getPublishedFaqs(today);
  assert.equal(published.length, 6);
  assert.equal(published.find((faq) => faq.id === "buro-adresi")?.answer, business.address.display);
  assert.equal(
    published.find((faq) => faq.id === "telefonla-iletisim")?.answer.includes(business.phone.display),
    true,
  );
  const experience = published.find((faq) => faq.id === "mesleki-deneyim");
  assert.equal(experience?.verification.status, "reported");
  assert.equal(
    experience?.verification.status === "reported" ? experience.verification.reportedAt : null,
    "2026-10-28",
  );
  assert.equal(experience?.answer.includes("5 yıldır"), true);
  assert.deepEqual(getPublishedFaqs("2026-10-28"), []);
});

test("SSS taslağı, pending kaynak ve teyitsiz hizmet ilişkisi görünmez", () => {
  const faq: FaqRecord = faqCatalog[0];
  const unpublishedService = { ...serviceCatalog[0], status: "draft" } as const;
  const hidden: readonly FaqRecord[] = [
    { ...faq, status: "draft" },
    { ...faq, verification: { status: "pending", source: "Teyit bekleniyor" } },
    { ...faq, publishedAt: "2026-11-19" },
      { ...faq, serviceIds: [unpublishedService.id] },
  ];
  for (const entry of hidden) {
    assert.deepEqual(filterPublishedFaqs([entry], [unpublishedService], business, today), []);
  }
  assert.equal(
    filterPublishedFaqs(
      [{ ...faq, serviceIds: [fixtureService.id] }],
      [fixtureService],
      fixtureProfile,
      today,
    ).length,
    1,
  );
});

test("varsayılan yayın takvimi host saat diliminden bağımsız İstanbul tarihidir", () => {
  assert.equal(getIstanbulDate(new Date("2026-11-17T20:59:59Z")), "2026-11-17");
  assert.equal(getIstanbulDate(new Date("2026-11-17T21:00:00Z")), "2026-11-18");
});
