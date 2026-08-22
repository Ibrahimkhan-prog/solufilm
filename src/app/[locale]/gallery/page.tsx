import type { Metadata } from "next";
import Image from "next/image";
import CompareSlider from "@/components/compare-slider";
import { GlarePanel, TintPanel } from "@/components/glare-tint-panels";
import GalleryTile from "@/components/gallery-tile";
import Reveal from "@/components/reveal";
import RatingBadge from "@/components/rating-badge";
import { getBeforeAfterPairs, getGalleryPage, urlFor } from "@/lib/sanity";
import type { Locale } from "@/i18n/config";
import { dictionary } from "@/i18n/dictionary";

export const revalidate = 60;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = await getGalleryPage();
  return {
    title: page?.metaTitle?.[locale as Locale] || "Gallery | Solufilm",
    description:
      page?.metaDescription?.[locale as Locale] ||
      "Before-and-after window film installations and client reviews.",
  };
}

const FALLBACK_PAIRS = [1, 2, 3, 4, 5, 6];

const MORE_PHOTOS: { variant: "before" | "after"; aspect: string }[] = [
  { variant: "after", aspect: "aspect-[3/4]" },
  { variant: "before", aspect: "aspect-square" },
  { variant: "after", aspect: "aspect-[4/5]" },
  { variant: "after", aspect: "aspect-square" },
  { variant: "before", aspect: "aspect-[3/4]" },
  { variant: "after", aspect: "aspect-[4/5]" },
  { variant: "after", aspect: "aspect-square" },
  { variant: "before", aspect: "aspect-[4/5]" },
];

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  const dict = dictionary[locale as Locale];
  const pairs = await getBeforeAfterPairs();
  const page = await getGalleryPage();
  const hasRealPairs = pairs.length > 0;

  const heading =
    page?.heading?.[locale as Locale] ||
    (locale === "fr" ? "Avant & après" : "Before & after");
  const introText =
    page?.introText?.[locale as Locale] ||
    (locale === "fr"
      ? "Passez le curseur sur une paire ci-dessous pour comparer. Installations reelles a Rive-Nord, Rive-Sud, Montreal, Laval et les Laurentides - de nouvelles paires sont ajoutees apres chaque projet."
      : "Move your cursor over any pair below to compare. Real installations from Rive-Nord, Rive-Sud, Montreal, Laval and the Laurentides - new pairs are added after every job.");
  const moreHeading = locale === "fr" ? "Autres installations recentes" : "More from recent installations";
  const moreSub =
    locale === "fr"
      ? "Un apercu du travail - mis a jour au fur et a mesure des projets."
      : "A closer look at the work - updated as new jobs wrap up.";

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 lg:py-20">
        <Reveal>
          <p className="text-sm font-medium text-navy-bright tracking-wide uppercase">
            {dict.nav.gallery}
          </p>
          <h1 className="mt-3 text-5xl sm:text-6xl font-bold tracking-tight leading-[0.98] text-off-white">
            {heading}
          </h1>
          <p className="mt-3 text-sm text-silver leading-relaxed max-w-xl">
            {introText}
          </p>
          <RatingBadge className="mt-5" />
        </Reveal>

        {hasRealPairs ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pairs.map((pair, i) => (
              <Reveal key={pair._id} delay={(i % 3) * 80}>
                <div className="card-surface rounded-2xl overflow-hidden">
                  <CompareSlider
                    before={
                      pair.beforeImage ? (
                        <Image
                          src={urlFor(pair.beforeImage).width(900).height(675).url()}
                          alt={pair.caption ? `Before - ${pair.caption}` : "Before window film installation"}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <GlarePanel />
                      )
                    }
                    after={
                      pair.afterImage ? (
                        <Image
                          src={urlFor(pair.afterImage).width(900).height(675).url()}
                          alt={pair.caption ? `After - ${pair.caption}` : "After window film installation"}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <TintPanel />
                      )
                    }
                  />
                </div>
                {pair.caption && (
                  <p className="mt-2 text-xs text-silver/70 text-center">
                    {pair.caption}
                  </p>
                )}
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FALLBACK_PAIRS.map((n, i) => (
              <Reveal key={n} delay={(i % 3) * 80}>
                <div className="card-surface rounded-2xl overflow-hidden">
                  <CompareSlider before={<GlarePanel index={i} />} after={<TintPanel index={i} />} initial={30 + n * 8} />
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-anthracite-line bg-anthracite-raised">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-20">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight text-off-white">
              {moreHeading}
            </h2>
            <p className="mt-2 text-sm text-silver max-w-md">
              {moreSub}
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
            {MORE_PHOTOS.map((tile, i) => (
              <Reveal key={i} delay={(i % 4) * 60}>
                <div className="card-surface rounded-2xl overflow-hidden">
                  <GalleryTile variant={tile.variant} aspect={tile.aspect} index={i} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
