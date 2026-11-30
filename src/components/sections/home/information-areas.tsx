import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui";
import { Suspense } from "react";
import { connection } from "next/server";
import { getTcmbBulletin, TCMB_URL } from "@/lib/data/tcmb";
import { CurrencyFlag, CurrencyTicker, type CurrencyQuote } from "./currency-ticker";
import tickerStyles from "./currency-ticker.module.css";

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
