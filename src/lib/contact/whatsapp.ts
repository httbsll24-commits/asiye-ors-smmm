export type ContactValues = Readonly<{
  name: string;
  phone: string;
  businessType: string;
  topic: string;
  message: string;
}>;

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const businessTypeOptions: readonly string[] = [
  "Şahıs İşletmesi",
  "Limited Şirket",
  "Anonim Şirket",
  "Diğer",
];

export type ContactValidationResult =
  | Readonly<{ ok: true; values: ContactValues }>
  | Readonly<{ ok: false; errors: ContactErrors }>;

const fields = ["name", "phone", "businessType", "topic", "message"] as const;
const singleLineBreaks = /[\r\n\u2028\u2029]/;
const characters = (value: string) => Array.from(value).length;

/** Read only the known own data fields; inherited fields and accessors are ignored. */
export function validateWhatsAppContact(input: unknown): ContactValidationResult {
  const raw: Record<keyof ContactValues, string> = {
    name: "",
    phone: "",
    businessType: "",
    topic: "",
    message: "",
  };
  const errors: ContactErrors = {};

  if (typeof input === "object" && input !== null && !Array.isArray(input)) {
    for (const field of fields) {
      const descriptor = Object.getOwnPropertyDescriptor(input, field);
      if (!descriptor || !("value" in descriptor)) continue;
      if (typeof descriptor.value !== "string") {
        errors[field] = "Bu alan metin olmalıdır.";
      } else {
        raw[field] = descriptor.value;
      }
    }
  }

  const values: ContactValues = {
    name: raw.name.normalize("NFC").trim(),
    phone: raw.phone.normalize("NFC").trim(),
    businessType: raw.businessType.normalize("NFC").trim(),
    topic: raw.topic.normalize("NFC").trim(),
    message: raw.message.normalize("NFC").replace(/\r\n?/g, "\n").trim(),
  };

  for (const field of fields) {
    if (!raw[field].isWellFormed()) errors[field] = "Geçerli karakterler kullanın.";
  }

  if (!errors.name) {
    if (singleLineBreaks.test(raw.name)) {
      errors.name = "Ad soyad tek satır olmalıdır.";
    } else if (characters(values.name) < 2 || characters(values.name) > 80) {
      errors.name = "Ad soyad 2–80 karakter olmalıdır.";
    }
  }

  if (!errors.message && (characters(values.message) < 10 || characters(values.message) > 1000)) {
    errors.message = "Mesajınız 10–1000 karakter olmalıdır.";
  }

  if (!errors.phone && values.phone) {
    const digits = values.phone.replace(/\D/g, "");
    if (
      singleLineBreaks.test(raw.phone) ||
      !/^\+?[0-9() -]+$/.test(values.phone) ||
      digits.length < 10 ||
      digits.length > 15 ||
      !/[1-9]/.test(digits)
    ) {
      errors.phone = "Telefon numarası 10–15 rakam içermelidir.";
    }
  }

  if (!errors.businessType && values.businessType && !businessTypeOptions.includes(values.businessType)) {
    errors.businessType = "Listeden bir işletme türü seçin.";
  }

  if (!errors.topic && (singleLineBreaks.test(raw.topic) || characters(values.topic) > 120)) {
    errors.topic = "Konu tek satır ve en fazla 120 karakter olmalıdır.";
  }

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, values };
}

/** Creates a draft link only. Opening or sending a message is the user's action. */
export function buildWhatsAppLink(phone: string, values: ContactValues): string {
  if (phone.length !== 13 || !/^\+90[1-9]\d{9}$/.test(phone)) {
    throw new TypeError("WhatsApp hedefi geçerli bir Türkiye E.164 numarası olmalıdır.");
  }

  const result = validateWhatsAppContact(values);
  if (!result.ok) throw new TypeError("İletişim bilgileri geçerli değil.");
  const contact = result.values;
  const lines = [
    "Merhaba, internet siteniz üzerinden iletişime geçmek istiyorum.",
    "",
    `Ad Soyad: ${contact.name}`,
  ];
  if (contact.phone) lines.push(`Telefon: ${contact.phone}`);
  if (contact.businessType) lines.push(`İşletme Türü: ${contact.businessType}`);
  if (contact.topic) lines.push(`Konu: ${contact.topic}`);
  lines.push("", "Mesaj:", contact.message);

  return `https://wa.me/${phone.slice(1)}?text=${encodeURIComponent(lines.join("\n"))}`;
}
