import type { Metadata } from "next";
import localFont from "next/font/local";
import { business } from "@/config/business";
import { assertBusinessProfile } from "@/lib/content/validation";
import { getDeploymentMetadata } from "@/lib/deployment";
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
  ...getDeploymentMetadata({
    VERCEL_ENV: process.env.VERCEL_ENV,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  }, business.siteUrl),
  title: business.name,
  description: `${business.name} — ${business.legalTitle}, ${business.address.locality} / ${business.address.region}.`,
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
