import { defineField, defineType } from "sanity";

export default defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  fieldsets: [{ name: "seo", title: "SEO" }],
  fields: [
    defineField({ name: "heading", title: "Heading", type: "localeString" }),
    defineField({
      name: "introText",
      title: "Intro text (optional override)",
      description: "If left empty, the page automatically lists your service areas from Site-wide Settings instead.",
      type: "localeText",
    }),
    defineField({ name: "metaTitle", title: "Browser tab title", type: "localeString", fieldset: "seo" }),
    defineField({ name: "metaDescription", title: "Search engine description", type: "localeText", fieldset: "seo" }),
  ],
});
