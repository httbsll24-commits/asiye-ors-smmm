import assert from "node:assert/strict";
import test from "node:test";
import { business } from "../src/config/business.ts";
import {
  buildWhatsAppLink,
  businessTypeOptions,
  validateWhatsAppContact,
  type ContactValues,
} from "../src/lib/contact/whatsapp.ts";

const contact: ContactValues = {
  name: "Öykü Şen",
  phone: "",
  businessType: "",
  topic: "",
  message: "İlk görüşme hakkında bilgi almak istiyorum.",
};

test("boş veya beklenen nesne biçiminde olmayan girdi zorunlu alanları geçmez", () => {
  for (const input of [undefined, null, "metin", [], {}, { name: " ", message: " " }]) {
    const result = validateWhatsAppContact(input);
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.ok(result.errors.name);
      assert.ok(result.errors.message);
    }
  }
});

test("Türkçe ve ayrık Unicode metinleri NFC olarak temizlenir", () => {
  const result = validateWhatsAppContact({
    ...contact,
    name: "  O\u0308yku\u0308 S\u0327en  ",
    phone: "  +90 (530) 123 45 67  ",
    businessType: " Şahıs İşletmesi ",
    topic: " İlk görüşme ",
    message: "  İşletmem için\r\nbilgi almak istiyorum.  ",
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.values.name, "Öykü Şen");
    assert.equal(result.values.phone, "+90 (530) 123 45 67");
    assert.equal(result.values.businessType, "Şahıs İşletmesi");
    assert.equal(result.values.topic, "İlk görüşme");
    assert.equal(result.values.message, "İşletmem için\nbilgi almak istiyorum.");
  }
});

test("ad ve mesaj sınırları Unicode karakterleri esas alır", () => {
  assert.equal(validateWhatsAppContact({ ...contact, name: "Ad", message: "a".repeat(10) }).ok, true);
  assert.equal(validateWhatsAppContact({ ...contact, name: "a".repeat(80), message: "a".repeat(1000) }).ok, true);
  assert.equal(validateWhatsAppContact({ ...contact, name: "a".repeat(81) }).ok, false);
  assert.equal(validateWhatsAppContact({ ...contact, name: "A" }).ok, false);
  assert.equal(validateWhatsAppContact({ ...contact, message: "a".repeat(9) }).ok, false);
  assert.equal(validateWhatsAppContact({ ...contact, message: "a".repeat(1001) }).ok, false);
  assert.equal(validateWhatsAppContact({ ...contact, message: "🙂".repeat(1000) }).ok, true);
});

test("ad ve konuya satır başı eklenemez; mesaj çok satırlı olabilir", () => {
  for (const name of ["Ayşe\nKonu: başka", "\r\nAyşe", "Ayşe\u2028Başka"]) {
    const result = validateWhatsAppContact({ ...contact, name });
    assert.equal(result.ok, false);
    if (!result.ok) assert.ok(result.errors.name);
  }
  assert.equal(validateWhatsAppContact({ ...contact, topic: "İlk görüşme\nBaşka konu" }).ok, false);
  assert.equal(validateWhatsAppContact({ ...contact, message: "İlk satır\nİkinci satır" }).ok, true);
});

test("isteğe bağlı telefon boş olabilir; biçimli 10–15 rakam kabul edilir", () => {
  for (const phone of ["", "5301234567", "0530 123 45 67", "+90 (530) 123 45 67", "+44 20 1234 5678"]) {
    assert.equal(validateWhatsAppContact({ ...contact, phone }).ok, true, phone);
  }
  for (const phone of ["530", "1234567890123456", "0000000000", "telefon", "https://example.com", "+90++5301234567", "0530\n1234567"]) {
    assert.equal(validateWhatsAppContact({ ...contact, phone }).ok, false, phone);
  }
});

test("işletme türü seçeneklerle, konu uzunluğu 120 karakterle sınırlıdır", () => {
  for (const businessType of businessTypeOptions) {
    assert.equal(validateWhatsAppContact({ ...contact, businessType }).ok, true);
  }
  assert.equal(validateWhatsAppContact({ ...contact, businessType: "Uydurma seçenek" }).ok, false);
  assert.equal(validateWhatsAppContact({ ...contact, topic: "a".repeat(120) }).ok, true);
  assert.equal(validateWhatsAppContact({ ...contact, topic: "a".repeat(121) }).ok, false);
  assert.equal(validateWhatsAppContact({ ...contact, name: 123 }).ok, false);
});

test("bilinmeyen ve prototip alanları taslağa taşınmaz; getter çalıştırılmaz", () => {
  const inherited = Object.create({
    name: contact.name,
    message: contact.message,
    businessType: "Anonim Şirket",
  });
  assert.equal(validateWhatsAppContact(inherited).ok, false);

  const input = Object.assign(Object.create({ topic: "Miras kalan konu" }), contact);
  Object.defineProperty(input, "topic", { get() { throw new Error("Getter çalışmamalı"); } });
  Object.defineProperty(input, "unknownField", { get() { throw new Error("Bilinmeyen getter çalışmamalı"); } });
  const result = validateWhatsAppContact(input);
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.values.topic, "");
    assert.deepEqual(Object.keys(result.values).sort(), ["businessType", "message", "name", "phone", "topic"]);
  }

  const polluted = JSON.parse(`{"name":"Öykü Şen","message":"Görüşme bilgisi istiyorum.","__proto__":{"isAdmin":true}}`);
  const parsed = validateWhatsAppContact(polluted);
  assert.equal(parsed.ok, true);
  if (parsed.ok) assert.equal(Object.hasOwn(parsed.values, "__proto__"), false);
});

test("taslak URL'si tek text parametresiyle Türkçe ve özel karakterleri korur", () => {
  const values: ContactValues = {
    ...contact,
    phone: "+90 (530) 123 45 67",
    businessType: "Limited Şirket",
    topic: "Şirket & görüşme?",
    message: "<b>Ödeme</b> & bilgi? #konu + yüzde % —\nİkinci satır.",
  };
  const url = new URL(buildWhatsAppLink(business.phone.e164, values));
  assert.equal(url.protocol, "https:");
  assert.equal(url.hostname, "wa.me");
  assert.equal(url.pathname, "/905309762090");
  assert.equal(url.hash, "");
  assert.deepEqual([...url.searchParams.keys()], ["text"]);
  const text = url.searchParams.get("text");
  assert.ok(text?.includes(`Ad Soyad: ${values.name}`));
  assert.ok(text?.includes(`Telefon: ${values.phone}`));
  assert.ok(text?.includes(`İşletme Türü: ${values.businessType}`));
  assert.ok(text?.includes(`Konu: ${values.topic}`));
  assert.ok(text?.endsWith(values.message));
});

test("boş isteğe bağlı alanlar WhatsApp mesaj taslağına eklenmez", () => {
  const text = new URL(buildWhatsAppLink(business.phone.e164, contact)).searchParams.get("text");
  assert.ok(text?.includes("Ad Soyad: Öykü Şen"));
  assert.ok(text?.includes("Mesaj:\n"));
  assert.equal(text?.includes("Telefon:"), false);
  assert.equal(text?.includes("İşletme Türü:"), false);
  assert.equal(text?.includes("Konu:"), false);
});

test("hedef numara protokol/yol enjekte edemez; yanlış ülke ve biçim reddedilir", () => {
  for (const phone of ["javascript:alert(1)", "https://example.com", "+905309762090?text=x", "+4402012345678", "05309762090", "+900000000000", "+905309762090\n"]) {
    assert.throws(() => buildWhatsAppLink(phone, contact), /E\.164/);
  }
  assert.throws(() => buildWhatsAppLink(business.phone.e164, { ...contact, message: "kısa" }), /geçerli değil/);
});

test("bozuk Unicode bağlantı oluşturulmadan doğrulamada reddedilir", () => {
  assert.equal(validateWhatsAppContact({ ...contact, name: "Ay\uD800şe" }).ok, false);
  assert.equal(validateWhatsAppContact({ ...contact, message: "Görüşme \uDFFF bilgisi" }).ok, false);
});
