import assert from "node:assert/strict";
import test from "node:test";
import { getDeploymentMetadata } from "../src/lib/deployment.ts";

const fallback = "https://business.example.com";
const productionHost = "project.vercel.app";

test("yalnız Vercel production ortamı indeksleme ve bağlantı takibine izin verir", () => {
  for (const environment of ["production", "preview", "development", "Production", "", undefined]) {
    const { robots } = getDeploymentMetadata({ VERCEL_ENV: environment }, fallback);
    assert.deepEqual(robots, {
      index: environment === "production",
      follow: environment === "production",
    });
  }
});

test("açık yayın adresi Vercel üretim domaininden önceliklidir ve normalize edilir", () => {
  const metadata = getDeploymentMetadata({
    VERCEL_ENV: "production",
    NEXT_PUBLIC_SITE_URL: "  HTTPS://WWW.EXAMPLE.COM:443/  ",
    VERCEL_PROJECT_PRODUCTION_URL: productionHost,
  }, fallback);
  assert.equal(metadata.metadataBase.href, "https://www.example.com/");
});

test("Vercel üretim domaini şemasız hosttan HTTPS origin oluşturur", () => {
  const metadata = getDeploymentMetadata({
    VERCEL_ENV: "preview",
    VERCEL_PROJECT_PRODUCTION_URL: " PROJECT.VERCEL.APP/ ",
  }, fallback);
  assert.equal(metadata.metadataBase.origin, "https://project.vercel.app");
  assert.deepEqual(metadata.robots, { index: false, follow: false });
});

test("ortam override olmadığında işletme adresi kullanılır ve yerel indeksleme kapalıdır", () => {
  const metadata = getDeploymentMetadata({}, fallback);
  assert.equal(metadata.metadataBase.href, `${fallback}/`);
  assert.deepEqual(metadata.robots, { index: false, follow: false });
});

test("bozuk veya origin dışı açık adresler güvenli Vercel domainine döner", () => {
  const invalidValues = [
    "", " ", "not a url", "example.com", "//example.com", "http://example.com",
    "javascript:alert(1)", "https://user@example.com", "https://user:secret@example.com",
    "https://@example.com", "https://example.com/path", "https://example.com/..",
    "https://example.com/%2e%2e", "https://example.com//", "https://example.com?",
    "https://example.com?x=1", "https://example.com#", "https://example.com#top",
    "https://example.com\\path", "https://exa\nmple.com", "https://example.com:8443",
    "http://localhost:3000", "https://localhost", "https://app.localhost",
  ];

  for (const value of invalidValues) {
    const metadata = getDeploymentMetadata({
      NEXT_PUBLIC_SITE_URL: value,
      VERCEL_PROJECT_PRODUCTION_URL: productionHost,
    }, fallback);
    assert.equal(metadata.metadataBase.origin, "https://project.vercel.app", value);
  }
});

test("geçersiz Vercel hostları işletmenin HTTPS origin adresine döner", () => {
  for (const value of [
    "", " ", "https://project.vercel.app", "http://project.vercel.app",
    "user@project.vercel.app", "project.vercel.app/path", "project.vercel.app/..",
    "project.vercel.app?", "project.vercel.app#top", "localhost:3000",
    "project.vercel.app:8443", "project.vercel.app\\path",
  ]) {
    const metadata = getDeploymentMetadata({
      NEXT_PUBLIC_SITE_URL: "invalid",
      VERCEL_PROJECT_PRODUCTION_URL: value,
    }, fallback);
    assert.equal(metadata.metadataBase.origin, fallback, value);
  }
});

test("tüm adresler geçersizse yapılandırma hatası açıkça bildirilir", () => {
  assert.throws(() => getDeploymentMetadata({}, "http://business.example.com"), /HTTPS origin/);
});

test("yardımcı fonksiyon ortam nesnesini değiştirmez ve çağrılar birbirini etkilemez", () => {
  const environment = Object.freeze({ VERCEL_ENV: "production" });
  const first = getDeploymentMetadata(environment, fallback);
  first.metadataBase.pathname = "/mutated";
  assert.equal(getDeploymentMetadata(environment, fallback).metadataBase.pathname, "/");
  assert.deepEqual(environment, { VERCEL_ENV: "production" });
});
