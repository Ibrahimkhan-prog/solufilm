import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { QuoteButton, CallButton, TextButton } from "@/components/contact-buttons";
import TrustBar from "@/components/trust-bar";
import Reveal from "@/components/reveal";
import RatingBadge from "@/components/rating-badge";
import { getSiteSettings, getSiteWideSettings, urlFor } from "@/lib/sanity";
import type { Locale } from "@/i18n/config";
import { dictionary } from "@/i18n/dictionary";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const settings = await getSiteSettings();
  return {
    title: settings?.metaTitle?.[locale as Locale] || "Solufilm | Window Film Installation",
    description:
      settings?.metaDescription?.[locale as Locale] ||
      "Heat-reducing, UV-blocking window film for homes and businesses across the greater Montreal area.",
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = dictionary[locale as Locale];
  const settings = await getSiteSettings();
  const siteWide = await getSiteWideSettings();

  const heroHeadline = settings?.heroHeadline?.[locale as Locale] || "Welcome to Solufilm.";
  const heroSubheadline =
    settings?.heroSubheadline?.[locale as Locale] ||
    "Heat-reducing, UV-blocking window film for homes and businesses, less glare, more privacy, furniture that doesn't fade. No windows replaced.";
  const heroImageUrl = settings?.heroImage
    ? urlFor(settings.heroImage).width(1920).url()
    : "/images/hero-placeholder.jpg";

  const whoWeAreHeadingLines = (
    settings?.whoWeAreHeading?.[locale as Locale] || "A film for every window,\nnot one film for every job."
  ).split("\n");
  const whoWeAreBody =
    settings?.whoWeAreBody?.[locale as Locale] ||
    "Solufilm measures every window on site and recommends the right film for its size, orientation and exposure, patio doors, bay windows, storefronts and standard residential glass are all handled differently. No single film applied everywhere.";
  const whoWeAreImageUrl = settings?.whoWeAreImage
    ? urlFor(settings.whoWeAreImage).width(1000).url()
    : "/images/who-we-are-placeholder.jpg";

  const ctaHeading = settings?.ctaHeading?.[locale as Locale] || "See our installations by region.";
  const ctaBody =
    settings?.ctaBody?.[locale as Locale] ||
    "Browse recent work across Rive-Nord, Rive-Sud, Montreal, Laval and the Laurentides, filtered by residential, commercial and decorative film.";

  const SERVICES = [
    {
      label: "Residential",
      title: settings?.residentialTitle?.[locale as Locale] || "Homes & condos",
      body:
        settings?.residentialDescription?.[locale as Locale] ||
        "Cuts glare and heat in living spaces, kitchens and sunrooms, while protecting furniture from UV fading.",
      image: "/images/services/residential-placeholder.jpg",
    },
    {
      label: "Commercial",
      title: settings?.commercialTitle?.[locale as Locale] || "Storefronts & offices",
      body:
        settings?.commercialDescription?.[locale as Locale] ||
        "Reduces cooling costs and glare in offices and storefronts, with a uniform exterior look across a building.",
      image: "/images/services/commercial-placeholder.jpg",
    },
    {
      label: "Decorative",
      title: settings?.decorativeTitle?.[locale as Locale] || "Mirror & frosted film",
      body:
        settings?.decorativeDescription?.[locale as Locale] ||
        "Reflective or frosted finish for ground-floor and street-facing glass, privacy without losing natural light.",
      image: "/images/services/decorative-placeholder.jpg",
    },
    {
      label: "Custom",
      title: settings?.customTitle?.[locale as Locale] || "Large-format & custom",
      body:
        settings?.customDescription?.[locale as Locale] ||
        "Bay windows, curved glass and non-standard sizes, measured and cut on a per-window basis.",
      image: "/images/services/custom-placeholder.jpg",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="grain-overlay relative sm:h-[82vh] sm:min-h-[640px] w-full overflow-hidden">
        <Image
          src={heroImageUrl}
          alt="Sunlight streaming through glass"
          fill
          priority
          className="object-cover scale-105"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-anthracite via-anthracite/65 to-anthracite/20"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-anthracite/90 via-anthracite/55 to-transparent"
          aria-hidden
        />

        <div className="relative z-10 flex sm:h-full items-center sm:items-end pt-14 pb-6 sm:py-0">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 sm:pb-10 lg:pb-14">
            <div className="max-w-4xl">
              <p className="text-xs font-medium text-navy-bright tracking-[0.15em] uppercase">
                Window film installation
              </p>
              <h1 className="font-serif-display mt-3 text-5xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-off-white">
                {heroHeadline}
              </h1>
              <p className="mt-5 max-w-md text-sm text-silver leading-relaxed">
                {heroSubheadline}
              </p>

              <div className="mt-6">
                <RatingBadge />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <QuoteButton locale={locale as Locale} dict={dict} />
                <CallButton phoneTel={siteWide?.phoneTel} dict={dict} />
                <TextButton phoneTel={siteWide?.phoneTel} dict={dict} />
                <Link
                  href={`/${locale}/gallery`}
                  className="inline-flex items-center gap-1.5 min-h-11 text-sm text-silver hover:text-off-white transition-colors"
                >
                  See our work
                  <ArrowRight size={14} strokeWidth={1.5} aria-hidden />
                </Link>
              </div>

              <TrustBar className="mt-7" />
            </div>
          </div>
        </div>
      </section>

      {/* Who we are - split section */}
      <section className="bg-anthracite">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 lg:py-20 grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="card-surface relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={whoWeAreImageUrl}
                alt="Modern glass building placeholder"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <p className="text-xs font-medium text-navy-bright tracking-[0.15em] uppercase">
                Who we are
              </p>
              <h2 className="font-serif-display mt-3 text-4xl sm:text-5xl leading-[1.1] text-off-white">
                {whoWeAreHeadingLines.map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < whoWeAreHeadingLines.length - 1 && <br />}
                  </span>
                ))}
              </h2>
              <p className="mt-5 text-sm text-silver leading-relaxed max-w-md">
                {whoWeAreBody}
              </p>
              <Link
                href={`/${locale}/about`}
                className="mt-6 inline-flex items-center gap-1.5 text-navy-bright hover:text-off-white transition-colors"
              >
                Learn more
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Navy CTA band - full bleed */}
      <section className="border-t border-anthracite-line bg-navy">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 lg:py-20 text-center">
          <Reveal>
            <h2 className="font-serif-display text-4xl sm:text-5xl leading-[1.1] text-off-white">
              {ctaHeading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-off-white/80 leading-relaxed max-w-xl mx-auto">
              {ctaBody}
            </p>
            <Link
              href={`/${locale}/gallery`}
              className="mt-8 inline-flex items-center gap-2 min-h-11 rounded bg-off-white px-6 py-3 text-sm font-semibold text-anthracite hover:bg-off-white/90 transition-colors"
            >
              View gallery
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services - 2x2 photo-led grid */}
      <section className="border-t border-anthracite-line bg-anthracite-raised">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 lg:py-20">
          <Reveal>
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-xs font-medium text-navy-bright tracking-[0.15em] uppercase">
                What we install
              </p>
              <h2 className="font-serif-display mt-3 text-4xl sm:text-5xl text-off-white">
                Our services
              </h2>
              <p className="mt-4 text-sm text-silver leading-relaxed">
                Solufilm offers film types tailored to how a space is
                actually used, from single-family homes to street-facing
                commercial glass.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {SERVICES.map(({ label, title, body, image }, i) => (
              <Reveal key={label} delay={i * 80}>
                <div className="card-surface rounded-2xl overflow-hidden border border-anthracite-line bg-anthracite">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={image}
                      alt={`${title} placeholder`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-medium text-navy-bright tracking-[0.14em] uppercase">
                      {label}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-off-white">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm text-silver leading-relaxed">
                      {body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}




