import type { Metadata } from "next";
import { QuoteButton } from "@/components/contact-buttons";
import type { Locale } from "@/i18n/config";
import Reveal from "@/components/reveal";
import StatsRow from "@/components/stats-row";
import PhotoPanel from "@/components/photo-panel";
import AboutTimeline from "@/components/about-timeline";
import AboutTeam from "@/components/about-team";
import TestimonialCarousel from "@/components/testimonial-carousel";
import { getAboutPage, urlFor } from "@/lib/sanity";
import { dictionary } from "@/i18n/dictionary";

export const revalidate = 60;

const DEFAULT_BODY = `Solufilm installs window film for homeowners and businesses across Rive-Nord, Rive-Sud, Montreal, Laval and the Laurentides. Our focus is simple: cut the heat and glare coming through your windows, protect what's inside from UV damage, and add privacy, without the cost or disruption of replacing your windows.

Every job starts with an on-site look at your windows, not a generic size chart. Different windows, patio doors, bay windows, storefront glass, call for different film, and we measure and recommend accordingly before any pricing is given.

We work directly with clients from first quote through installation, so the person who measures your windows is the same team that installs the film.`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const page = await getAboutPage();
  return {
    title: page?.metaTitle?.[locale as Locale] || "About Us | Solufilm",
    description:
      page?.metaDescription?.[locale as Locale] ||
      "Solufilm installs heat-reducing, UV-blocking window film across Rive-Nord, Rive-Sud, Montreal, Laval and the Laurentides.",
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = dictionary[locale as Locale];
  const page = await getAboutPage();

  const heading = page?.heading?.[locale as Locale] || "Local window film installation, done properly";
  const paragraphs = (page?.bodyText?.[locale as Locale] || DEFAULT_BODY).split(/\n\s*\n/);
  const imageUrl = page?.image
    ? urlFor(page.image).width(1600).url()
    : "/images/about-placeholder.jpg";

  const localizedMilestones = page?.milestones?.map((m) => ({
    year: m.year,
    title: m.title?.[locale as Locale],
    description: m.description?.[locale as Locale],
  }));

  const localizedTeamMembers = page?.teamMembers?.map((t) => ({
    name: t.name,
    role: t.role?.[locale as Locale],
    photo: t.photo,
  }));

  return (
    <>
      <section className="relative mx-auto max-w-3xl px-4 sm:px-6 py-11 lg:py-16 overflow-hidden">
        <span
          className="pointer-events-none select-none absolute -top-2 right-0 sm:right-2 font-serif-display leading-none text-silver/20 text-[clamp(6rem,16vw,12rem)] z-0"
        >
          01
        </span>

        <Reveal>
          <p className="relative z-10 text-sm font-medium text-navy-bright tracking-wide uppercase">
            {dict.about.eyebrow}
          </p>
          <h1 className="relative z-10 mt-3 text-5xl sm:text-6xl font-bold tracking-tight leading-[0.98] text-off-white">
            {heading}
          </h1>
          <div className="relative z-10 mt-6 space-y-4 text-sm text-silver leading-relaxed">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <StatsRow className="relative z-10 mt-8" dict={dict} />
        </Reveal>

        <Reveal delay={150}>
          <div className="relative z-10 mt-8">
            <QuoteButton locale={locale as Locale} />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-11 lg:pb-16 border-t border-anthracite-line pt-11 lg:pt-16">
        <span className="block pointer-events-none select-none font-serif-display leading-none text-silver/20 text-[clamp(3.5rem,9vw,6rem)] mb-3 sm:mb-4">
          02
        </span>
        <Reveal>
          <PhotoPanel
            src={imageUrl}
            alt="Glass wall detail"
            className="aspect-[16/7] w-full"
          />
        </Reveal>
      </section>

      <AboutTimeline heading={page?.milestonesHeading?.[locale as Locale]} milestones={localizedMilestones} />

      <AboutTeam heading={page?.teamHeading?.[locale as Locale]} members={localizedTeamMembers} />

      <section className="border-t border-anthracite-line bg-anthracite-raised">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight text-off-white">
              {locale === "fr" ? "Ce que disent nos clients" : "What clients say"}
            </h2>
          </Reveal>
          <div className="mt-8">
            <TestimonialCarousel />
          </div>
        </div>
      </section>
    </>
  );
}
