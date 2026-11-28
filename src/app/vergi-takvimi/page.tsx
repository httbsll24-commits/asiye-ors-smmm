import type { Metadata } from "next";
import { CalendarDays, ExternalLink } from "lucide-react";
import { InteriorPage } from "@/components/content/interior-page";
import { TaxEventCard } from "@/components/tax-calendar/tax-event-card";
import { business } from "@/config/business";
import { filterTaxEvents, getTaxCalendarMonths, getTaxCalendarWindow, GIB_CALENDAR_URL, istanbulToday, validCalendarMonth } from "@/lib/tax-calendar";
import styles from "./tax-calendar.module.css";

export const metadata: Metadata = {
  title: `Vergi Takvimi | ${business.name}`,
  description: "Gelir İdaresi Başkanlığı kaynaklı vergi takvimini ay ve konuya göre inceleyin.",
  alternates: { canonical: "/vergi-takvimi" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

function formatMonth(value: string): string {
  return new Intl.DateTimeFormat("tr-TR", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}-01T00:00:00Z`));
}

export default async function TaxCalendarPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const today = istanbulToday();
  const currentMonth = today.slice(0, 7);
  const requestedMonth = validCalendarMonth(params.ay) ? params.ay : "";
  const month = requestedMonth >= currentMonth ? requestedMonth : "";
  const months = month ? [month] : getTaxCalendarMonths(today);
  const query = typeof params.ara === "string" ? params.ara.slice(0, 100) : "";
  const calendar = await getTaxCalendarWindow(months);
  const events = calendar.status === "available" ? filterTaxEvents(calendar.events, month, query, today) : [];

  return (
    <InteriorPage pathname="/vergi-takvimi" eyebrow="BİLGİ MERKEZİ" title="Vergi takvimi" description="Beyan, bildirim ve ödeme tarihlerini GİB verileriyle inceleyin." breadcrumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Vergi Takvimi" }]}>
      <div className={styles.layout}>
        <aside className={styles.filters} aria-labelledby="filter-heading">
          <h2 id="filter-heading">Takvimi filtrele</h2>
          <form method="get" action="/vergi-takvimi">
            <div className={styles.filterField}><label htmlFor="month">Ay seçin</label><input id="month" name="ay" type="month" min={currentMonth} max="2100-12" defaultValue={month} aria-describedby="month-hint" /></div>
            <div className={styles.filterField}><label htmlFor="query">Konu veya vergi türü</label><input id="query" name="ara" type="search" maxLength={100} defaultValue={query} placeholder="Örn. KDV" /></div>
            <p id="month-hint" className={styles.filterHint}>Ay seçmezseniz bu ay ve sonraki iki ay gösterilir. Daha ileri bir ay seçebilirsiniz.</p>
            <div className={styles.filterActions}><button type="submit" className="ui-button ui-button--primary">Sonuçları göster</button><a href="/vergi-takvimi" className={styles.reset}>Filtreleri temizle</a></div>
          </form>
        </aside>
        <section className={styles.results} aria-labelledby="results-heading" data-calendar-today={today} data-calendar-months={months.join(",")}>
          <div className={styles.intro}>
            <div><p className={styles.eyebrow}>GELİR İDARESİ BAŞKANLIĞI</p><h2 id="results-heading">Yaklaşan ve ileri tarihler</h2></div>
            <a href={GIB_CALENDAR_URL} target="_blank" rel="noopener noreferrer">GİB takvimini aç <ExternalLink size={15} aria-hidden="true" /></a>
          </div>
          <div className={styles.notice}>
            <p className={styles.scope}>{month ? formatMonth(month) : `${formatMonth(months[0])} – ${formatMonth(months[months.length - 1])}`} · <time dateTime={today}>{formatDate(today)}</time> ve sonrası.</p>
            <p>Süresi geçen kayıtlar gösterilmez. Son tarih bugünse “Son gün”, 1–7 gün kaldıysa kum saatiyle “Yaklaşan”, daha sonraysa “İleri tarih” olarak işaretlenir.</p>
            {requestedMonth && requestedMonth < currentMonth && <p>Seçilen geçmiş ay yerine güncel üç aylık görünüm gösteriliyor.</p>}
            <p>Takvim genel bilgilendirme amaçlıdır; tüm yükümlülükleri veya özel durumları kapsamayabilir. Süre uzatımları ve istisnalar için GİB duyurularını kontrol edin.</p>
            {calendar.status === "available" && <p>GİB verisi son başarılı sorgulama: <time dateTime={calendar.fetchedAt}>{new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "long", timeStyle: "short" }).format(new Date(calendar.fetchedAt))}</time> (Türkiye saati).</p>}
            {calendar.status === "available" && Boolean(calendar.missingMonths?.length) && <p>Verisine ulaşılamayan aylar: {calendar.missingMonths?.map(formatMonth).join(", ")}. Diğer ayların alınabilen kayıtları gösteriliyor.</p>}
            {calendar.status === "available" && calendar.incomplete && <p>Bazı kayıtlar doğrulanamadı veya sonuç sınırına ulaşıldı; liste eksik olabilir. Resmî takvimi kontrol edin.</p>}
          </div>
          {calendar.status === "unavailable" ? (
            <div className={styles.empty} role="status"><CalendarDays size={26} aria-hidden="true" /><h3>Takvim bilgilerine şu anda ulaşılamıyor.</h3><p>Güncel tarihler için doğrudan GİB takvimini ziyaret edebilirsiniz.</p><a href={GIB_CALENDAR_URL} target="_blank" rel="noopener noreferrer">Resmî vergi takvimine git <ExternalLink size={15} aria-hidden="true" /></a></div>
          ) : events.length === 0 ? (
            <div className={styles.empty} role="status"><CalendarDays size={26} aria-hidden="true" /><h3>Bu filtrelerle bugün veya sonrası için kayıt bulunamadı.</h3><p>Başka bir ileri ay veya arama ifadesi deneyebilirsiniz. Bu sonuç yükümlülük bulunmadığı anlamına gelmez.</p></div>
          ) : (
            <><p className={styles.count}>{events.length} kayıt gösteriliyor · son tarihe göre sıralı</p><ol className={styles.eventList}>{events.map((event) => <li key={event.id}><TaxEventCard event={event} today={today} /></li>)}</ol></>
          )}
        </section>
      </div>
    </InteriorPage>
  );
}
