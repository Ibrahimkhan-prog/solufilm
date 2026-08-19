import type { Metadata } from "next";
import { PortableText } from "@portabletext/react";
import Reveal from "@/components/reveal";
import { getBlogPosts, getBlogPage } from "@/lib/sanity";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getBlogPage();
  return {
    title: page?.metaTitle || "Blog | Solufilm",
    description: page?.metaDescription || "Window film tips, guides and updates from Solufilm.",
  };
}

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const page = await getBlogPage();

  const emptyHeading = page?.emptyStateHeading || "First posts coming soon";
  const emptyBody =
    page?.emptyStateBody ||
    "We're preparing our first articles on window film, heat and UV protection, and what to expect from an installation. Check back soon.";

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-14 lg:py-20">
      <Reveal>
        <p className="text-sm font-medium text-navy-bright tracking-wide uppercase">
          Blog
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
            From the blog
          </h1>
        )}
      </Reveal>

      {posts.length > 0 && (
        <div className="mt-10 space-y-8">
          {posts.map((post, i) => (
            <Reveal key={post._id} delay={i * 80}>
              <article className="card-surface rounded-2xl border border-anthracite-line bg-anthracite-raised p-6">
                <p className="text-xs text-silver/70">
                  {new Date(post.publishedDate).toLocaleDateString("en-CA", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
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
