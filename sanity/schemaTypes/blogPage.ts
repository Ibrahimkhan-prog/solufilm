import { defineField, defineType } from "sanity";

export default defineType({
  name: "blogPage",
  title: "Blog Page",
  type: "document",
  fieldsets: [
    { name: "empty", title: "Text shown when no posts are published yet" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "emptyStateHeading", title: "Heading", type: "localeString", fieldset: "empty" }),
    defineField({ name: "emptyStateBody", title: "Body text", type: "localeText", fieldset: "empty" }),
    defineField({ name: "metaTitle", title: "Browser tab title", type: "localeString", fieldset: "seo" }),
    defineField({ name: "metaDescription", title: "Search engine description", type: "localeText", fieldset: "seo" }),
  ],
});
