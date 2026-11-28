import type { Metadata } from "next";
import localFont from "next/font/local";
import { business } from "@/config/business";
import { assertBusinessProfile } from "@/lib/content/validation";
import "./globals.css";

const inter = localFont({
  src: "../../public/fonts/InterVariable.woff2",
  variable: "--font-inter",
  weight: "400 600",
  style: "normal",
  display: "swap",
});

assertBusinessProfile(business);

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: business.name,
  description: `${business.name} — ${business.legalTitle}, ${business.address.locality} / ${business.address.region}.`,
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main-content">
          Ana içeriğe geç
        </a>
        {children}
      </body>
    </html>
  );
}
