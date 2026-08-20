import type { Metadata } from "next";
import {
  Space_Grotesk,
  Inter,
  IBM_Plex_Mono,
  Cormorant_Garamond,
} from "next/font/google";
import "../globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import MobileCtaBar from "@/components/mobile-cta-bar";
import SmoothScroll from "@/components/smooth-scroll";
import { getSiteWideSettings } from "@/lib/sanity";
import { locales, type Locale } from "@/i18n/config";
import { dictionary } from "@/i18n/dictionary";
import { notFound } from "next/navigation";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Solufilm Inc | Window Film Installation - Montreal, Laval, Laurentides",
  description:
    "Heat-reducing, UV-blocking window film installed for homes and businesses across Rive Nord, Rive Sud, Montreal, Laval and the Laurentides. Request a quote today.",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const dict = dictionary[locale as Locale];
  const siteWide = await getSiteWideSettings();

  return (
    <html
      lang={locale}
      className={`h-full ${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} ${cormorant.variable}`}
    >
      <body className="min-h-full flex flex-col bg-anthracite text-off-white">
        <SmoothScroll />
        <SiteHeader siteWide={siteWide} locale={locale as Locale} dict={dict} />
        <main className="flex-1">{children}</main>
        <SiteFooter locale={locale as Locale} dict={dict} />
        <MobileCtaBar phoneTel={siteWide?.phoneTel} locale={locale as Locale} dict={dict} />
      </body>
    </html>
  );
}
