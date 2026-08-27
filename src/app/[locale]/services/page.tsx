import type { Metadata } from "next";
import { Sun, ShieldCheck, EyeOff, Sparkles } from "lucide-react";
import { QuoteButton } from "@/components/contact-buttons";
import type { Locale } from "@/i18n/config";
import { dictionary } from "@/i18n/dictionary";
import Reveal from "@/components/reveal";
import PhotoPanel from "@/components/photo-panel";
import { getServicesPage, urlFor } from "@/lib/sanity";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const page = await getServicesPage();
  return {
    title: page?.metaTitle?.[locale as Locale] || "Services | Solufilm Window Film",
    description:
      page?.metaDescription?.[locale as Locale] ||
      "Heat-reducing, UV-blocking reflective window film for residential and commercial windows, matched to your window size and exposure.",
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getServicesPage();
  const dict = dictionary[locale as Locale];

  const introHeading = page?.introHeading?.[locale as Locale] || "Window film, matched to your windows";
  const introBody =
    page?.introBody?.[locale as Locale] ||
    "Solufilm film is a reflective film applied directly to your existing glass, like a large laminate. It blocks UV rays and solar radiation while creating one-way visibility, so people outside see a soft, reflective surface while your view out stays completely clear. It comes in different variants for different window sizes and exposures, we measure on site and recommend the right one rather than applying a single film everywhere.";
  const heroImageUrl = page?.heroImage
    ? urlFor(page.heroImage).width(1200).url()
    : "/images/services-placeholder.jpg";

  const TYPES = [
    {
      title: page?.residentialWindowsTitle?.[locale as Locale] || "Residential windows",
      body:
        page?.residentialWindowsBody?.[locale as Locale] ||
        "Standard, bay and sliding windows in living areas, bedrooms and kitchens, where heat and glare affect comfort most.",
    },
    {
      title: page?.patioDoorsTitle?.[locale as Locale] || "Patio & balcony doors",
      body:
        page?.patioDoorsBody?.[locale as Locale] ||
        "Large-format glass that lets in the most sun and the most heat. Film here has the biggest day-to-day impact.",
    },
    {
      title: page?.commercialStorefrontsTitle?.[locale as Locale] || "Commercial storefronts",
      body:
        page?.commercialStorefrontsBody?.[locale as Locale] ||
        "Street-facing display glass, where heat control and appearance both matter for the business behind it.",
    },
  ];

  const BENEFITS = [
    {
      icon: Sun,
      title: page?.heatReductionTitle?.[locale as Locale] || "Heat reduction",
      body: page?.heatReductionBody?.[locale as Locale] || "Less solar heat and radiation through the glass, so rooms stay cooler and air conditioning works less.",
    },
    {
      icon: ShieldCheck,
      title: page?.uvProtectionTitle?.[locale as Locale] || "UV protection",
      body: page?.uvProtectionBody?.[locale as Locale] || "Blocks the UV rays that fade flooring, furniture and artwork over time.",
    },
    {
      icon: EyeOff,
      title: page?.privacyTitle?.[locale as Locale] || "Privacy",
      body: page?.privacyBody?.[locale as Locale] || "A reflective finish that creates one-way visibility, under typical daylight conditions it's difficult for people outside to see in, while your view out stays clear.",
    },
    {
      icon: Sparkles,
      title: page?.aestheticsTitle?.[locale as Locale] || "Aesthetics",
      body: page?.aestheticsBody?.[locale as Locale] || "A clean, consistent tint across every window, applied without altering how they open.",
    },
  ];

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-11 lg:py-16 grid gap-10 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div>
            <p className="text-sm font-medium text-navy-bright tracking-wide uppercase">
              Services
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-off-white">
              {introHeading}
            </h1>
            <p className="mt-4 text-silver leading-relaxed">
              {introBody}
            </p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <PhotoPanel
            src={heroImageUrl}
            alt="Window glass detail"
            className="aspect-[4/3] w-full"
          />
        </Reveal>
      </section>

      <section className="border-t border-anthracite-line bg-anthracite-raised">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-11 lg:py-13">
          <Reveal>
            <h2 className="text-2xl font-semibold text-off-white">
              {locale === "fr" ? "Où nous installons" : "Where we install"}
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {TYPES.map((t, i) => (
              <Reveal key={t.title} delay={i * 80}>
                <div className="card-surface rounded-2xl border border-anthracite-line bg-anthracite p-5 h-full">
                  <h3 className="font-medium text-off-white">{t.title}</h3>
                  <p className="mt-1.5 text-sm text-silver leading-relaxed">{t.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-11 lg:py-13">
        <Reveal>
          <h2 className="text-2xl font-semibold text-off-white">{locale === "fr" ? "Ce que fait le film" : "What the film does"}</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="card-surface rounded-2xl border border-anthracite-line bg-anthracite-raised p-5 h-full">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy/20 text-navy-bright">
                  <Icon size={18} strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="mt-4 font-medium text-off-white">{title}</h3>
                <p className="mt-1.5 text-sm text-silver leading-relaxed">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <QuoteButton locale={locale as Locale} dict={dict} />
        </div>
      </section>
    </>
  );
}
