import { CalendarDays, FileText, Hourglass, Tag } from "lucide-react";
import { getTaxEventTiming, type TaxEvent } from "@/lib/tax-calendar";
import styles from "./tax-event-card.module.css";

export type TaxEventCardProps = Readonly<{
  event: TaxEvent;
  today: string;
  compact?: boolean;
  headingLevel?: 3 | 4;
}>;

const fullDateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const shortDateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const monthFormatter = new Intl.DateTimeFormat("tr-TR", {
  month: "short",
  timeZone: "UTC",
});

export function TaxEventCard({
  event,
  today,
  compact = false,
  headingLevel = 3,
}: TaxEventCardProps) {
  const timing = getTaxEventTiming(event.endDate, today);
  if (timing.status === "past") return null;

  const start = new Date(`${event.startDate}T00:00:00Z`);
  const deadline = new Date(`${event.endDate}T00:00:00Z`);
  const fullStart = fullDateFormatter.format(start);
  const fullDeadline = fullDateFormatter.format(deadline);
  const period = event.period.trim();
  const subject = event.subject.trim();
  const taxType = event.taxType.trim();
  const description = event.description.trim();
  const hasMetadata = Boolean(subject || taxType);
  const Heading = headingLevel === 4 ? "h4" : "h3";
  const StatusIcon = timing.status === "future" ? CalendarDays : Hourglass;
  const titleId = `tax-event-heading-${event.id}`;

  return (
    <article
      className={`${styles.card}${compact ? ` ${styles.compact}` : ""}`}
      data-tax-event-id={event.id}
      data-deadline={event.endDate}
      data-timing={timing.status}
      aria-labelledby={titleId}
    >
      <div className={styles.dateColumn}>
        <time
          className={styles.deadline}
          dateTime={event.endDate}
          aria-label={`Son tarih: ${fullDeadline}`}
        >
          <span className={styles.day}>{deadline.getUTCDate()}</span>
          <span className={styles.month}>{monthFormatter.format(deadline)}</span>
        </time>
        <span className={styles.badge}>
          <StatusIcon size={13} strokeWidth={1.6} aria-hidden="true" />
          {timing.label}
        </span>
      </div>

      <div className={styles.content}>
        <div className={styles.topLine}>
          {period && <p className={styles.period}>{period}</p>}
          <div className={styles.range}>
            <CalendarDays size={14} strokeWidth={1.6} aria-hidden="true" />
            <span className={styles.rangeDates}>
              {event.startDate !== event.endDate && (
                <>
                  <time dateTime={event.startDate} aria-label={fullStart}>
                    {shortDateFormatter.format(start)}
                  </time>
                  <span aria-hidden="true"> – </span>
                </>
              )}
              <time dateTime={event.endDate} aria-label={fullDeadline}>
                {shortDateFormatter.format(deadline)}
              </time>
            </span>
          </div>
        </div>

        <Heading id={titleId} className={styles.title}>{event.title}</Heading>

        {!compact && (hasMetadata || description) && (
          <div className={styles.details}>
            {hasMetadata && (
              <dl className={styles.metadata}>
                {subject && (
                  <div>
                    <dt>
                      <FileText size={16} strokeWidth={1.6} aria-hidden="true" />
                      <span className={styles.srOnly}>Konu</span>
                    </dt>
                    <dd>{subject}</dd>
                  </div>
                )}
                {taxType && (
                  <div>
                    <dt>
                      <Tag size={16} strokeWidth={1.6} aria-hidden="true" />
                      <span className={styles.srOnly}>Vergi türü</span>
                    </dt>
                    <dd>{taxType}</dd>
                  </div>
                )}
              </dl>
            )}
            {description && <p className={styles.description}>{description}</p>}
          </div>
        )}
      </div>
    </article>
  );
}
