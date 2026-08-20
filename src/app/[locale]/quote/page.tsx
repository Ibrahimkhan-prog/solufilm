import type { Metadata } from "next";
import { Phone, MessageSquare, Mail, MapPin } from "lucide-react";
import QuoteForm from "@/components/quote-form";
import Reveal from "@/components/reveal";
import { PHONE_DISPLAY, PHONE_TEL, QUOTE_EMAIL, SERVICE_AREAS } from "@/lib/site";
import { getQuotePage, getSiteWideSettings } from "@/lib/sanity";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getQuotePage();
  return {
    title: page?.metaTitle || "Request a Quote | Solufilm",
    description:
      page?.metaDescription ||
      "Request a window film quote. Tell us about your windows and location, no prices are shown until we've reviewed your request.",
  };
}

export default async function QuotePage() {
  const page = await getQuotePage();
  const siteWide = await getSiteWideSettings();

  const eyebrow = page?.eyebrow || "No obligation to book";
  const heading = page?.heading || "Get your window film quote";
  const introText =
    page?.introText ||
    "Add each window you'd like covered, or skip the details and ask for a callback instead, either way, a member of the Solufilm team will follow up personally.";
  const sidebarHeading = page?.sidebarHeading || "Prefer to talk directly?";
  const sidebarBody = page?.sidebarBody || "Skip the form, reach the Solufilm team straight away.";

  const phoneDisplay = siteWide?.phoneDisplay || PHONE_DISPLAY;
  const phoneTel = siteWide?.phoneTel || PHONE_TEL;
  const email = siteWide?.quoteEmail || QUOTE_EMAIL;
  const areas = siteWide?.serviceAreas?.length ? siteWide.serviceAreas : SERVICE_AREAS;

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 lg:py-20">
      <Reveal>
        <p className="text-sm font-medium text-navy-bright tracking-wide uppercase">
          {eyebrow}
        </p>
        <h1 className="font-serif-display mt-3 text-5xl sm:text-6xl tracking-tight leading-[0.98] text-off-white">
          {heading}
        </h1>
        <p className="mt-3 text-sm text-silver leading-relaxed max-w-xl">
          {introText}
        </p>
      </Reveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <Reveal delay={100}>
          <QuoteForm serviceAreas={areas} />
        </Reveal>

        <Reveal delay={160}>
          <div className="rounded-2xl border border-anthracite-line bg-anthracite-raised p-6 sm:p-8">
            <h2 className="font-serif-display text-2xl text-off-white">
              {sidebarHeading}
            </h2>
            <p className="mt-2 text-sm text-silver leading-relaxed">
              {sidebarBody}
            </p>

            <div className="mt-7 space-y-6 divide-y divide-anthracite-line">
              <div>
                <div className="flex items-center gap-2.5 text-off-white">
                  <Phone size={17} strokeWidth={1.5} aria-hidden />
                  <h3 className="font-medium">Call us</h3>
                </div>
                <a
                  href={`tel:${phoneTel}`}
                  className="mt-1.5 block font-mono-data text-sm text-navy-bright hover:text-off-white transition-colors"
                >
                  {phoneDisplay}
                </a>
                <p className="mt-1 text-xs text-silver/70">
                  Mon-Fri, business hours
                </p>
              </div>

              <div className="pt-6">
                <div className="flex items-center gap-2.5 text-off-white">
                  <MessageSquare size={17} strokeWidth={1.5} aria-hidden />
                  <h3 className="font-medium">Text us</h3>
                </div>
                <a
                  href={`sms:${phoneTel}`}
                  className="mt-1.5 block font-mono-data text-sm text-navy-bright hover:text-off-white transition-colors"
                >
                  {phoneDisplay}
                </a>
              </div>

              <div className="pt-6">
                <div className="flex items-center gap-2.5 text-off-white">
                  <Mail size={17} strokeWidth={1.5} aria-hidden />
                  <h3 className="font-medium">Email us</h3>
                </div>
                <a
                  href={`mailto:${email}`}
                  className="mt-1.5 block text-sm text-navy-bright hover:text-off-white transition-colors break-all"
                >
                  {email}
                </a>
              </div>

              <div className="pt-6">
                <div className="flex items-center gap-2.5 text-off-white">
                  <MapPin size={17} strokeWidth={1.5} aria-hidden />
                  <h3 className="font-medium">Service areas</h3>
                </div>
                <p className="mt-1.5 text-sm text-silver leading-relaxed">
                  {areas.join(" - ")}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
