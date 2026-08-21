import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import MobileCtaBar from "@/components/mobile-cta-bar";
import SmoothScroll from "@/components/smooth-scroll";
import SetHtmlLang from "@/components/set-html-lang";
import { getSiteWideSettings } from "@/lib/sanity";
import { locales, type Locale } from "@/i18n/config";
import { dictionary } from "@/i18n/dictionary";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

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
    <>
      <SetHtmlLang locale={locale as Locale} />
      <SmoothScroll />
      <SiteHeader siteWide={siteWide} locale={locale as Locale} dict={dict} />
      <main className="flex-1">{children}</main>
      <SiteFooter locale={locale as Locale} dict={dict} />
      <MobileCtaBar phoneTel={siteWide?.phoneTel} locale={locale as Locale} dict={dict} />
    </>
  );
}
