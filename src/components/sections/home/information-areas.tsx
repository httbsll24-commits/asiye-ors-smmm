import { ArrowRight, BookOpen, CalendarDays, ClipboardList, FileText, MapPin, Megaphone, MessageCircle, UserRound } from "lucide-react";
import { Container } from "@/components/ui";
import { business } from "@/config/business";
import { Suspense } from "react";
import { connection } from "next/server";
import { getTcmbBulletin, TCMB_URL } from "@/lib/data/tcmb";
import { filterTaxEvents, getTaxCalendarMonths, getTaxCalendarWindow, GIB_CALENDAR_URL, istanbulToday } from "@/lib/tax-calendar";
import { TaxEventCard } from "@/components/tax-calendar/tax-event-card";
import { CurrencyFlag, CurrencyTicker, type CurrencyQuote } from "./currency-ticker";
import tickerStyles from "./currency-ticker.module.css";
import styles from "./home.module.css";

const currencyNames = { USD: "Dolar", EUR: "Euro", GBP: "Sterlin" } as const;

function RatesUnavailable({ loading = false }: { loading?: boolean }) {
  return (
    <section id="exchange-rates" data-status={loading ? "loading" : "unavailable"} className={tickerStyles.strip} aria-label="Döviz alış ve satış bilgileri">
      <Container className={tickerStyles.inner}>
        <div className={tickerStyles.unavailable}>
          <p className={tickerStyles.status} role="status">{loading ? "Kur bilgisi yükleniyor." : "Kur bilgisine şu anda ulaşılamıyor."}</p>
          <ul className={tickerStyles.unavailableCurrencies} aria-label="Veri bekleyen para birimleri">
        {(["USD", "EUR", "GBP"] as const).map((code) => (
            <li key={code}><CurrencyFlag code={code} /><strong>{code}</strong><span>{currencyNames[code]} · —</span></li>
        ))}
          </ul>
        </div>
        <div className={tickerStyles.meta}><p>Günlük gösterge kuru; anlık piyasa fiyatı değildir.</p><a href={TCMB_URL}>TCMB kaynağı <ArrowRight size={14} aria-hidden="true" /></a></div>
      </Container>
    </section>
  );
}

async function CurrentRates() {
  // A failed build-time request must not freeze an empty result into the page.
  await connection();
  const bulletin = await getTcmbBulletin();
  if (!bulletin) return <RatesUnavailable />;
  const [year, month, day] = bulletin.date.split("-");
  const format = (value: number) => new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 4, maximumFractionDigits: 5 }).format(value);
  const quotes: readonly CurrencyQuote[] = bulletin.rates.map(({ code, buying, selling }) => ({
    code,
    name: currencyNames[code],
    buying: format(buying),
    selling: format(selling),
  }));
  return (
    <section id="exchange-rates" data-status="available" className={tickerStyles.strip} aria-label="Döviz alış ve satış kurları">
      <Container className={tickerStyles.inner}>
        <CurrencyTicker quotes={quotes} date={bulletin.date} />
        <div className={tickerStyles.meta}>
          <p>Bülten tarihi: <time dateTime={bulletin.date}>{day}.{month}.{year}</time> · Günlük gösterge kuru; anlık piyasa fiyatı değildir.</p>
          <a href={TCMB_URL}>TCMB kaynağı <ArrowRight size={14} aria-hidden="true" /></a>
        </div>
      </Container>
    </section>
  );
}

export function ExchangeRatesStrip() {
  return <Suspense fallback={<RatesUnavailable loading />}><CurrentRates /></Suspense>;
}

export function QuickInformation() {
  const items = [
    { title: "Mali müşavirle görüşme", description: "İşletmenizin ihtiyaçlarını konuşarak başlayın.", icon: ClipboardList, href: "#surec" },
    { title: "Görüşme öncesi", description: "Sorularınızı ve önceliklerinizi belirleyin.", icon: BookOpen, href: "#sikca-sorulan-sorular" },
    { title: "Mesleki kimlik", description: "Unvan ve deneyim bilgisine göz atın.", icon: UserRound, href: "#hakkimizda" },
    { title: "Büro ve iletişim", description: business.address.locality + "’deki adres ve telefon bilgilerine ulaşın.", icon: MapPin, href: "#iletisim" },
  ];
  return (
    <div className={styles.quickSection}>
      <Container><div className={styles.quickGrid}>{items.map(({ title, description, icon: Icon, href }) => (
        <a key={title} href={href} className={styles.quickCard}><span className={styles.iconCircle}><Icon size={26} strokeWidth={1.6} aria-hidden="true" /></span><div><h2>{title}</h2><p>{description}</p></div></a>
      ))}</div></Container>
    </div>
  );
}

function EmptyRows({ kind }: { kind: "calendar" | "announcements" }) {
  const calendar = kind === "calendar";
  return (
    <div className={styles.emptyContent}>
      <div className={styles.emptyMain}>
        <span className={styles.emptyIcon}>{calendar ? <CalendarDays size={27} aria-hidden="true" /> : <FileText size={27} aria-hidden="true" />}</span>
        <div><strong>{calendar ? "Doğrulanmış takvim kaydı bekleniyor" : "Henüz yayımlanmış duyuru bulunmuyor"}</strong><p>{calendar ? "Bu alan yükümlülüklerinizin tamamını göstermez." : "Doğrulanmış duyurular bu alanda listelenecek."}</p></div>
      </div>
      <div className={styles.emptyLines} aria-hidden="true"><span /><span /><span /></div>
    </div>
  );
}

export function UpcomingInformation() {
  return (
    <section id="bilgi-merkezi" data-status="unavailable" tabIndex={-1} className={styles.upcoming} aria-labelledby="upcoming-heading">
      <Container>
        <div className={styles.upcomingTitle}><div><p className={styles.eyebrow}>GÜNCEL KALIN</p><h2 id="upcoming-heading">Yaklaşan yükümlülükler ve duyurular</h2></div><p>Vergi takvimi ve duyurular hakkında bilgi alın.</p></div>
        <div className={styles.upcomingGrid}>
          <Suspense fallback={<CalendarSummary loading />}><CurrentCalendarSummary /></Suspense>
          <article id="duyurular" data-status="unavailable" tabIndex={-1} className={styles.informationCard} aria-labelledby="announcements-heading">
            <h3 id="announcements-heading"><Megaphone size={20} aria-hidden="true" />Son Duyurular</h3>
            <EmptyRows kind="announcements" />
            <p className={styles.informationFooter}>Duyuru içeriği henüz sunulmuyor <MessageCircle size={14} aria-hidden="true" /></p>
          </article>
        </div>
      </Container>
    </section>
  );
}

function CalendarSummary({ loading = false }: { loading?: boolean }) {
  return <article id="vergi-takvimi" data-status={loading ? "loading" : "unavailable"} tabIndex={-1} className={styles.informationCard} aria-labelledby="tax-heading">
    <h3 id="tax-heading"><CalendarDays size={20} aria-hidden="true" />Yaklaşan Vergi Takvimi</h3>
    <p>{loading ? "Takvim bilgileri yükleniyor." : "Takvim bilgilerine şu anda ulaşılamıyor."}</p>
    <a className={styles.informationFooter} href={GIB_CALENDAR_URL}>GİB vergi takvimi <ArrowRight size={14} aria-hidden="true" /></a>
  </article>;
}

async function CurrentCalendarSummary() {
  await connection();
  const today = istanbulToday();
  const result = await getTaxCalendarWindow(getTaxCalendarMonths(today));
  if (result.status === "unavailable") return <CalendarSummary />;
  const events = filterTaxEvents(result.events, "", "", today).slice(0, 3);
  return <article id="vergi-takvimi" data-status="available" data-calendar-today={today} tabIndex={-1} className={styles.informationCard} aria-labelledby="tax-heading">
    <h3 id="tax-heading"><CalendarDays size={20} aria-hidden="true" />Yaklaşan Vergi Takvimi</h3>
    {events.length ? <ul className={styles.calendarSummary}>{events.map((event) => <li key={event.id}><TaxEventCard event={event} today={today} compact headingLevel={4} /></li>)}</ul> : <p>Bu ay ve sonraki iki ay için bugün veya sonrasına ait kayıt bulunamadı; diğer ayları ve resmî takvimi kontrol edin.</p>}
    <p className={styles.calendarNote}>Bugün ve sonrası · Yaklaşan: son 7 gün · Kaynak: GİB · Son başarılı sorgulama: {new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" }).format(new Date(result.fetchedAt))}{result.incomplete ? " · Liste eksik olabilir; ayrıntılar takvim sayfasında." : ""}</p>
    <a className={styles.informationFooter} href="/vergi-takvimi">Tüm vergi takvimi</a>
  </article>;
}
