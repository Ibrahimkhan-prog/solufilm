import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Home Page",
  type: "document",
  __experimental_actions: ["update", "publish"],
  fieldsets: [
    { name: "hero", title: "Hero" },
    { name: "whoWeAre", title: "Who we are section" },
    { name: "cta", title: "Navy CTA band" },
    { name: "services", title: "Services grid (4 cards)" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "heroHeadline", title: "Hero headline", type: "string", fieldset: "hero" }),
    defineField({ name: "heroSubheadline", title: "Hero subheadline", type: "text", rows: 3, fieldset: "hero" }),
    defineField({ name: "heroImage", title: "Hero background photo", type: "image", options: { hotspot: true }, fieldset: "hero" }),

    defineField({ name: "whoWeAreHeading", title: "Heading (new line = line break)", type: "text", rows: 2, fieldset: "whoWeAre" }),
    defineField({ name: "whoWeAreBody", title: "Body paragraph", type: "text", rows: 4, fieldset: "whoWeAre" }),
    defineField({ name: "whoWeAreImage", title: "Photo", type: "image", options: { hotspot: true }, fieldset: "whoWeAre" }),

    defineField({ name: "ctaHeading", title: "Heading", type: "string", fieldset: "cta" }),
    defineField({ name: "ctaBody", title: "Body paragraph", type: "text", rows: 3, fieldset: "cta" }),

    defineField({ name: "residentialTitle", title: "Residential - title", type: "string", fieldset: "services" }),
    defineField({ name: "residentialDescription", title: "Residential - description", type: "text", rows: 2, fieldset: "services" }),
    defineField({ name: "commercialTitle", title: "Commercial - title", type: "string", fieldset: "services" }),
    defineField({ name: "commercialDescription", title: "Commercial - description", type: "text", rows: 2, fieldset: "services" }),
    defineField({ name: "decorativeTitle", title: "Decorative - title", type: "string", fieldset: "services" }),
    defineField({ name: "decorativeDescription", title: "Decorative - description", type: "text", rows: 2, fieldset: "services" }),
    defineField({ name: "customTitle", title: "Custom - title", type: "string", fieldset: "services" }),
    defineField({ name: "customDescription", title: "Custom - description", type: "text", rows: 2, fieldset: "services" }),

    defineField({ name: "footerBadge1Text", title: "Footer badge 1 (warranty)", type: "string" }),
    defineField({ name: "footerBadge2Text", title: "Footer badge 2 (since 2024)", type: "string" }),

    defineField({ name: "metaTitle", title: "Browser tab title", type: "string", fieldset: "seo" }),
    defineField({ name: "metaDescription", title: "Search engine description", type: "text", rows: 2, fieldset: "seo" }),
  ],
});
