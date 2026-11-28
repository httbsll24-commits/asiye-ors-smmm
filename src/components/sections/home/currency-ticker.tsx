"use client";

import { Pause, Play } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import styles from "./currency-ticker.module.css";

export type CurrencyQuote = Readonly<{
  code: "USD" | "EUR" | "GBP";
  name: string;
  buying: string;
  selling: string;
}>;

export type CurrencyTickerProps = Readonly<{
  quotes: readonly CurrencyQuote[];
  date: string;
}>;

const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function CurrencyFlag({ code }: Readonly<{ code: CurrencyQuote["code"] }>) {
  return (
    <svg className={styles.flag} viewBox="0 0 36 24" aria-hidden="true">
      {code === "USD" ? (
        <>
          <path fill="#fff" d="M0 0h36v24H0z" />
          {[0, 4, 8, 12, 16, 20].map((y) => <path key={y} fill="#B22234" d={`M0 ${y}h36v2H0z`} />)}
          <path fill="#163A70" d="M0 0h15v13H0z" />
          {[3, 7, 11].flatMap((x) => [3, 7, 11].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r=".7" fill="#fff" />))}
        </>
      ) : code === "EUR" ? (
        <>
          <path fill="#163A70" d="M0 0h36v24H0z" />
          {Array.from({ length: 12 }, (_, index) => <circle key={index} cx={18 + 7 * Math.sin(index * Math.PI / 6)} cy={12 - 7 * Math.cos(index * Math.PI / 6)} r=".7" fill="#F4CC58" />)}
        </>
      ) : (
        <>
          <path fill="#163A70" d="M0 0h36v24H0z" />
          <path stroke="#fff" strokeWidth="5" d="m0 0 36 24M36 0 0 24" />
          <path stroke="#B22234" strokeWidth="2" d="m0 0 36 24M36 0 0 24" />
          <path stroke="#fff" strokeWidth="8" d="M18 0v24M0 12h36" />
          <path stroke="#B22234" strokeWidth="4" d="M18 0v24M0 12h36" />
        </>
      )}
    </svg>
  );
}

export function CurrencyTicker({ quotes, date }: CurrencyTickerProps) {
  // The server and no-JavaScript view show one complete, stationary quote list.
  const enhanced = useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot);
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={styles.ticker}
      data-enhanced={enhanced ? "true" : "false"}
      data-paused={paused ? "true" : "false"}
      data-bulletin-date={date}
    >
      <div className={styles.viewport} aria-live="off">
        <div className={styles.track}>
          {([0, 1, 2] as const).map((copy) => (
            <ul
              key={copy}
              className={styles.group}
              data-copy={copy > 0 ? "true" : "false"}
              aria-hidden={copy > 0 ? true : undefined}
              aria-label={copy === 0 ? "Döviz alış ve satış kurları" : undefined}
            >
              {quotes.map((quote) => (
                <li key={quote.code} className={styles.quote}>
                  <CurrencyFlag code={quote.code} />
                  <div className={styles.quoteBody}>
                    <p className={styles.currencyName}><strong>{quote.code}</strong><span>{quote.name}</span></p>
                    <dl className={styles.prices}>
                      <div><dt>Alış</dt><dd>{quote.buying} <span>TL</span></dd></div>
                      <div><dt>Satış</dt><dd>{quote.selling} <span>TL</span></dd></div>
                    </dl>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className={styles.controls} hidden={!enhanced}>
        <button
          type="button"
          className={styles.pauseButton}
          aria-label={paused ? "Kur akışını oynat" : "Kur akışını duraklat"}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          <span>{paused ? "Oynat" : "Duraklat"}</span>
        </button>
      </div>
    </div>
  );
}
