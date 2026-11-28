import { Fragment } from "react";
import { Plus } from "lucide-react";
import { business } from "@/config/business";
import type { FaqRecord } from "@/content/faqs";
import styles from "./interior.module.css";

export type FaqListProps = Readonly<{
  items: readonly FaqRecord[];
}>;

export function FaqAnswer({ answer }: Readonly<{ answer: string }>) {
  const phone = business.phone.display;
  if (!phone || !answer.includes(phone)) return answer;

  return answer.split(phone).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && (
        <a
          href={`tel:${business.phone.e164}`}
          aria-label={`${phone} numarasını arayın`}
        >
          {phone}
        </a>
      )}
      {part}
    </Fragment>
  ));
}

export function FaqList({ items }: FaqListProps) {
  if (items.length === 0) return null;

  return (
    <div className={styles.faqList}>
      {items.map((item) => (
        <details id={`faq-${item.id}`} key={item.id} className={styles.faqItem}>
          <summary>
            <span>{item.question}</span>
            <Plus size={19} strokeWidth={1.6} aria-hidden="true" />
          </summary>
          <div className={styles.faqAnswer}>
            <p><FaqAnswer answer={item.answer} /></p>
          </div>
        </details>
      ))}
    </div>
  );
}
