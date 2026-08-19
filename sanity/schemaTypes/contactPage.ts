import { defineField, defineType } from "sanity";

export default defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  __experimental_actions: ["update", "publish"],
  fieldsets: [{ name: "seo", title: "SEO" }],
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({
      name: "introText",
      title: "Intro text (optional override)",
      description: "If left empty, the page automatically lists your service areas from Site-wide Settings instead.",
      type: "text",
      rows: 3,
    }),
    defineField({ name: "metaTitle", title: "Browser tab title", type: "string", fieldset: "seo" }),
    defineField({ name: "metaDescription", title: "Search engine description", type: "text", rows: 2, fieldset: "seo" }),
  ],
});
