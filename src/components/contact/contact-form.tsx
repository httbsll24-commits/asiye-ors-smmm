"use client";

import {
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { ChevronDown, CircleAlert, MessageCircle } from "lucide-react";
import {
  buildWhatsAppLink,
  businessTypeOptions,
  validateWhatsAppContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact/whatsapp";
import styles from "./contact-form.module.css";

export type ContactFormProps = Readonly<{
  phone: Readonly<{ display: string; e164: string }>;
  topics: readonly string[];
}>;

const fieldOrder = ["name", "phone", "businessType", "topic", "message"] as const;
const fieldIds = {
  name: "contact-name",
  phone: "contact-phone",
  businessType: "contact-business-type",
  topic: "contact-topic",
  message: "contact-message",
} as const;

function subscribeToHydration() {
  return () => {};
}

function clientSnapshot() {
  return true;
}

function serverSnapshot() {
  return false;
}

function FieldError({ id, error }: Readonly<{ id: string; error?: string }>) {
  if (!error) return null;

  return (
    <p id={id} className={styles.error}>
      <CircleAlert size={15} strokeWidth={1.7} aria-hidden="true" />
      <span>{error}</span>
    </p>
  );
}

export function ContactForm({ phone, topics }: ContactFormProps) {
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    clientSnapshot,
    serverSnapshot,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formError, setFormError] = useState("");
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const topicOptions = [...new Set(topics.map((topic) => topic.normalize("NFC").trim()).filter(Boolean))];
  const hasErrors = Object.values(errors).some(Boolean);

  function descriptionIds(field: keyof ContactValues, hint?: string) {
    return [hint, errors[field] ? `${fieldIds[field]}-error` : undefined]
      .filter(Boolean)
      .join(" ") || undefined;
  }

  function showErrors(nextErrors: ContactErrors) {
    setErrors(nextErrors);
    const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
    if (!firstInvalid) return;

    window.requestAnimationFrame(() => {
      formRef.current
        ?.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
          `[name="${firstInvalid}"]`,
        )
        ?.focus();
    });
  }

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    setPreparedUrl(null);
    setStatus("");
    setFormError("");

    const field = event.target.name;
    if (!fieldOrder.some((name) => name === field)) return;
    const key = field as keyof ContactValues;
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hydrated) return;

    setPreparedUrl(null);
    setStatus("");
    setFormError("");
    const result = validateWhatsAppContact(
      Object.fromEntries(new FormData(event.currentTarget)),
    );
    if (!result.ok) {
      showErrors(result.errors);
      return;
    }
    if (result.values.topic && !topicOptions.includes(result.values.topic)) {
      showErrors({ topic: "Lütfen listeden bir konu seçin." });
      return;
    }

    let whatsappUrl: string;
    try {
      whatsappUrl = buildWhatsAppLink(phone.e164, result.values);
    } catch {
      setFormError("WhatsApp bağlantısı hazırlanamadı. Aşağıdaki telefon numarasından ulaşabilirsiniz.");
      return;
    }

    setErrors({});
    setPreparedUrl(whatsappUrl);
    setStatus("WhatsApp bağlantınız hazır. Mesajı WhatsApp’ta siz gönderirsiniz.");
    try {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    } catch {
      setStatus("WhatsApp otomatik açılamadı. Aşağıdaki bağlantıyla devam edin; mesajı WhatsApp’ta siz gönderirsiniz.");
    }
  }

  return (
    <form
      ref={formRef}
      className={styles.form}
      method="post"
      noValidate
      aria-label="WhatsApp iletişim formu"
      aria-describedby="contact-notice"
      onSubmit={handleSubmit}
      onChange={handleChange}
    >
      {hasErrors && (
        <p className={styles.errorSummary} role="alert">
          <CircleAlert size={18} aria-hidden="true" />
          Lütfen işaretli alanları kontrol edin.
        </p>
      )}
      {formError && (
        <div className={styles.errorSummary} role="alert">
          <CircleAlert size={18} aria-hidden="true" />
          <p>{formError} <a href={`tel:${phone.e164}`}>{phone.display}</a></p>
        </div>
      )}

      <fieldset className={styles.fields} disabled={!hydrated}>
        <legend className={styles.legend}>Mesaj bilgileri</legend>

        <div className={styles.field}>
          <label htmlFor={fieldIds.name}>Ad Soyad <span>(zorunlu)</span></label>
          <input
            className={styles.control}
            id={fieldIds.name}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Adınız ve soyadınız"
            minLength={2}
            maxLength={80}
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={descriptionIds("name")}
          />
          <FieldError id={`${fieldIds.name}-error`} error={errors.name} />
        </div>

        <div className={styles.field}>
          <label htmlFor={fieldIds.phone}>Telefon <span>(isteğe bağlı)</span></label>
          <input
            className={styles.control}
            id={fieldIds.phone}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Telefon numaranız"
            maxLength={32}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={descriptionIds("phone", "contact-phone-hint")}
          />
          <p id="contact-phone-hint" className={styles.hint}>Doldurursanız 10–15 rakam kullanın.</p>
          <FieldError id={`${fieldIds.phone}-error`} error={errors.phone} />
        </div>

        <div className={styles.field}>
          <label htmlFor={fieldIds.businessType}>İşletme Türü <span>(isteğe bağlı)</span></label>
          <div className={styles.selectWrap}>
            <select
              className={`${styles.control} ${styles.select}`}
              id={fieldIds.businessType}
              name="businessType"
              defaultValue=""
              aria-invalid={errors.businessType ? true : undefined}
              aria-describedby={descriptionIds("businessType")}
            >
              <option value="">İşletme türünü seçin</option>
              {businessTypeOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <ChevronDown className={styles.selectIcon} size={18} aria-hidden="true" />
          </div>
          <FieldError id={`${fieldIds.businessType}-error`} error={errors.businessType} />
        </div>

        <div className={styles.field}>
          <label htmlFor={fieldIds.topic}>Konu <span>(isteğe bağlı)</span></label>
          <div className={styles.selectWrap}>
            <select
              className={`${styles.control} ${styles.select}`}
              id={fieldIds.topic}
              name="topic"
              defaultValue=""
              aria-invalid={errors.topic ? true : undefined}
              aria-describedby={descriptionIds("topic")}
            >
              <option value="">Konu seçin</option>
              {topicOptions.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
            </select>
            <ChevronDown className={styles.selectIcon} size={18} aria-hidden="true" />
          </div>
          <FieldError id={`${fieldIds.topic}-error`} error={errors.topic} />
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor={fieldIds.message}>Mesajınız <span>(zorunlu)</span></label>
          <textarea
            className={`${styles.control} ${styles.message}`}
            id={fieldIds.message}
            name="message"
            rows={5}
            placeholder="İşletmenizi ve görüşmek istediğiniz konuyu kısaca paylaşın."
            minLength={10}
            maxLength={1000}
            required
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={descriptionIds("message", "contact-message-hint")}
          />
          <p id="contact-message-hint" className={styles.hint}>Mesajınızı 10–1000 karakterle yazın.</p>
          <FieldError id={`${fieldIds.message}-error`} error={errors.message} />
        </div>

        <p id="contact-notice" className={`${styles.notice} ${styles.fullWidth}`}>
          WhatsApp açılır; mesajı orada siz gönderirsiniz. Lütfen kimlik veya mali belge bilgisi paylaşmayın.
        </p>
        <button className={`${styles.submit} ${styles.fullWidth}`} type="submit" disabled={!hydrated}>
          <MessageCircle size={19} strokeWidth={1.7} aria-hidden="true" />
          WhatsApp’ta devam et
        </button>
      </fieldset>

      <div className={styles.result}>
        <p className={styles.status} role="status" aria-live="polite" aria-atomic="true">{status}</p>
        {preparedUrl && (
          <a className={styles.fallback} href={preparedUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp açılmadıysa buraya tıklayın
          </a>
        )}
      </div>
      <noscript>
        <p className={styles.noScript}>
          Formu kullanmak için JavaScript’i açın veya <a href={`tel:${phone.e164}`}>{phone.display}</a> numarasını arayın.
        </p>
      </noscript>
    </form>
  );
}
