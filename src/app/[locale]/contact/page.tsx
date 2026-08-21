import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { CallButton, TextButton, QuoteButton, DisplayPhone } from "@/components/contact-buttons";
import { QUOTE_EMAIL, SERVICE_AREAS } from "@/lib/site";
import Reveal from "@/components/reveal";
import { getContactPage, getSiteWideSettings } from "@/lib/sanity";
import { dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/config";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const page = await getContactPage();
  return {
    title: page?.metaTitle?.[locale as Locale] || "Contact | Solufilm",
    description: page?.metaDescription?.[locale as Locale] || "Call, text, or request a quote from Solufilm window film installation.",
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = dictionary[locale as Locale];
  const page = await getContactPage();
  const siteWide = await getSiteWideSettings();

  const heading = page?.heading?.[locale as Locale] || "Talk to Solufilm";
  const areas = siteWide?.serviceAreas?.length ? siteWide.serviceAreas : SERVICE_AREAS;
  const introText =
    page?.introText?.[locale as Locale] ||
    `Serving ${areas.join(", ")}. Call or text us directly, or request a quote and we'll follow up.`;
  const email = siteWide?.quoteEmail || QUOTE_EMAIL;

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-14 lg:py-20">
      <Reveal>
        <p className="text-sm font-medium text-navy-bright tracking-wide uppercase">
          Contact
        </p>
        <h1 className="mt-3 text-5xl sm:text-6xl font-bold tracking-tight leading-[0.98] text-off-white">
          {heading}
        </h1>
        <p className="mt-3 text-sm text-silver leading-relaxed max-w-lg">
          {introText}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <QuoteButton locale={locale as Locale} dict={dict} />
          <CallButton phoneTel={siteWide?.phoneTel} dict={dict} />
          <TextButton phoneTel={siteWide?.phoneTel} dict={dict} />
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="card-surface mt-10 rounded-2xl border border-anthracite-line bg-anthracite-raised p-6 space-y-3 text-sm text-silver">
          <p className="text-off-white font-medium">Direct contact</p>
          <p>
            Phone / text: <DisplayPhone phoneDisplay={siteWide?.phoneDisplay} phoneTel={siteWide?.phoneTel} />
          </p>
          <p className="flex items-center gap-2">
            <Mail size={14} strokeWidth={1.5} className="text-navy-bright" aria-hidden />
            <a href={`mailto:${email}`} className="hover:text-off-white transition-colors">
              {email}
            </a>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
