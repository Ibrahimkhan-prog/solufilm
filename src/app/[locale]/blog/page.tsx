import type { Metadata } from "next";
import { PortableText } from "@portabletext/react";
import Reveal from "@/components/reveal";
import { getBlogPosts, getBlogPage } from "@/lib/sanity";
import type { Locale } from "@/i18n/config";
import { dictionary } from "@/i18n/dictionary";

export const revalidate = 60;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = await getBlogPage();
  return {
    title: page?.metaTitle?.[locale as Locale] || "Blog | Solufilm",
    description:
      page?.metaDescription?.[locale as Locale] ||
      "Window film tips, guides and updates from Solufilm.",
  };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  const dict = dictionary[locale as Locale];
  const posts = await getBlogPosts();
  const page = await getBlogPage();

  const emptyHeading =
    page?.emptyStateHeading?.[locale as Locale] ||
    (locale === "fr" ? "Premiers articles a venir" : "First posts coming soon");
  const emptyBody =
    page?.emptyStateBody?.[locale as Locale] ||
    (locale === "fr"
      ? "Nous preparons nos premiers articles sur le film pour fenetres, la protection contre la chaleur et les UV, et ce a quoi s'attendre lors d'une installation. Revenez bientot."
      : "We're preparing our first articles on window film, heat and UV protection, and what to expect from an installation. Check back soon.");
  const fromBlog = locale === "fr" ? "Depuis le blogue" : "From the blog";

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-14 lg:py-20">
      <Reveal>
        <p className="text-sm font-medium text-navy-bright tracking-wide uppercase">
          {dict.nav.blog}
        </p>
        {posts.length === 0 ? (
          <>
            <h1 className="mt-3 text-5xl sm:text-6xl font-bold tracking-tight leading-[0.98] text-off-white">
              {emptyHeading}
            </h1>
            <p className="mt-4 text-sm text-silver leading-relaxed max-w-xl">
              {emptyBody}
            </p>
          </>
        ) : (
          <h1 className="mt-3 text-5xl sm:text-6xl font-bold tracking-tight leading-[0.98] text-off-white">
            {fromBlog}
          </h1>
        )}
      </Reveal>

      {posts.length > 0 && (
        <div className="mt-10 space-y-8">
          {posts.map((post, i) => (
            <Reveal key={post._id} delay={i * 80}>
              <article className="card-surface rounded-2xl border border-anthracite-line bg-anthracite-raised p-6">
                <p className="text-xs text-silver/70">
                  {new Date(post.publishedDate).toLocaleDateString(
                    locale === "fr" ? "fr-CA" : "en-CA",
                    { year: "numeric", month: "long", day: "numeric" }
                  )}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-off-white">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="mt-2 text-sm text-silver leading-relaxed">
                    {post.excerpt}
                  </p>
                )}
                <div className="prose prose-invert prose-sm mt-4 max-w-none text-silver">
                  <PortableText value={post.body as never} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
