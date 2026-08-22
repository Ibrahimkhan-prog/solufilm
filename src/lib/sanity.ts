import { createClient, type SanityClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import type { Image } from "sanity";
import { projectId, dataset, apiVersion } from "../../sanity/env";

export const client: SanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

const builder = imageUrlBuilder(client);
export function urlFor(source: Image) {
  return builder.image(source);
}

export type BeforeAfterPair = {
  _id: string;
  caption?: string;
  beforeImage?: Image;
  afterImage?: Image;
  order?: number;
  date?: string;
};

export async function getBeforeAfterPairs(): Promise<BeforeAfterPair[]> {
  try {
    return await client.fetch(
      `*[_type == "beforeAfterPair"] | order(coalesce(order, 999) asc, date desc){
        _id, caption, beforeImage, afterImage, order, date
      }`
    );
  } catch {
    return [];
  }
}

export type BlogPost = {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  body?: unknown;
  publishedDate: string;
};

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    return await client.fetch(
      `*[_type == "blogPost"] | order(publishedDate desc){
        _id, title, slug, excerpt, body, publishedDate
      }`
    );
  } catch {
    return [];
  }
}

export type FaqItem = {
  _id: string;
  question: string;
  answer: string;
  order?: number;
};

export async function getFaqItems(): Promise<FaqItem[]> {
  try {
    return await client.fetch(
      `*[_type == "faqItem"] | order(coalesce(order, 999) asc){
        _id, question, answer, order
      }`
    );
  } catch {
    return [];
  }
}

export type LocaleField = {
  fr?: string;
  en?: string;
};

export type SiteSettings = {
  heroHeadline?: LocaleField;
  heroSubheadline?: LocaleField;
  heroImage?: Image;
  whoWeAreHeading?: LocaleField;
  whoWeAreBody?: LocaleField;
  whoWeAreImage?: Image;
  ctaHeading?: LocaleField;
  ctaBody?: LocaleField;
  residentialTitle?: LocaleField;
  residentialDescription?: LocaleField;
  commercialTitle?: LocaleField;
  commercialDescription?: LocaleField;
  decorativeTitle?: LocaleField;
  decorativeDescription?: LocaleField;
  customTitle?: LocaleField;
  customDescription?: LocaleField;
  footerBadge1Text?: LocaleField;
  footerBadge2Text?: LocaleField;
  metaTitle?: LocaleField;
  metaDescription?: LocaleField;
};

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    return await client.fetch(`*[_type == "siteSettings"][0]`);
  } catch {
    return null;
  }
}

export type ServicesPage = {
  introHeading?: LocaleField;
  introBody?: LocaleField;
  heroImage?: Image;
  residentialWindowsTitle?: LocaleField;
  residentialWindowsBody?: LocaleField;
  patioDoorsTitle?: LocaleField;
  patioDoorsBody?: LocaleField;
  commercialStorefrontsTitle?: LocaleField;
  commercialStorefrontsBody?: LocaleField;
  heatReductionTitle?: LocaleField;
  heatReductionBody?: LocaleField;
  uvProtectionTitle?: LocaleField;
  uvProtectionBody?: LocaleField;
  privacyTitle?: LocaleField;
  privacyBody?: LocaleField;
  aestheticsTitle?: LocaleField;
  aestheticsBody?: LocaleField;
  metaTitle?: LocaleField;
  metaDescription?: LocaleField;
};

export async function getServicesPage(): Promise<ServicesPage | null> {
  try {
    return await client.fetch(`*[_type == "servicesPage"][0]`);
  } catch {
    return null;
  }
}

export type Milestone = {
  year?: string;
  title?: LocaleField;
  description?: LocaleField;
};

export type TeamMember = {
  name?: string;
  role?: LocaleField;
  photo?: Image;
};

export type AboutPage = {
  heading?: LocaleField;
  bodyText?: LocaleField;
  image?: Image;
  milestonesHeading?: LocaleField;
  milestones?: Milestone[];
  teamHeading?: LocaleField;
  teamMembers?: TeamMember[];
  metaTitle?: LocaleField;
  metaDescription?: LocaleField;
};

export async function getAboutPage(): Promise<AboutPage | null> {
  try {
    return await client.fetch(`*[_type == "aboutPage"][0]`);
  } catch {
    return null;
  }
}

export type ContactPage = {
  heading?: LocaleField;
  introText?: LocaleField;
  metaTitle?: LocaleField;
  metaDescription?: LocaleField;
};

export async function getContactPage(): Promise<ContactPage | null> {
  try {
    return await client.fetch(`*[_type == "contactPage"][0]`);
  } catch {
    return null;
  }
}

export type GalleryPage = {
  heading?: LocaleField;
  introText?: LocaleField;
  metaTitle?: LocaleField;
  metaDescription?: LocaleField;
};

export async function getGalleryPage(): Promise<GalleryPage | null> {
  try {
    return await client.fetch(`*[_type == "galleryPage"][0]`);
  } catch {
    return null;
  }
}

export type BlogPage = {
  emptyStateHeading?: LocaleField;
  emptyStateBody?: LocaleField;
  metaTitle?: LocaleField;
  metaDescription?: LocaleField;
};

export async function getBlogPage(): Promise<BlogPage | null> {
  try {
    return await client.fetch(`*[_type == "blogPage"][0]`);
  } catch {
    return null;
  }
}

export type QuotePage = {
  eyebrow?: string;
  heading?: string;
  introText?: string;
  sidebarHeading?: string;
  sidebarBody?: string;
  metaTitle?: string;
  metaDescription?: string;
};

export async function getQuotePage(): Promise<QuotePage | null> {
  try {
    return await client.fetch(`*[_type == "quotePage"][0]`);
  } catch {
    return null;
  }
}

export type SiteWideSettings = {
  phoneDisplay?: string;
  phoneTel?: string;
  quoteEmail?: string;
  serviceAreas?: string[];
  footerDescription?: string;
  navServicesLabel?: string;
  navGalleryLabel?: string;
  navBlogLabel?: string;
  navAboutLabel?: string;
};

export async function getSiteWideSettings(): Promise<SiteWideSettings | null> {
  try {
    return await client.fetch(`*[_type == "siteWideSettings"][0]`);
  } catch {
    return null;
  }
}
