import { defineField, defineType } from "sanity";

export default defineType({
  name: "blogPage",
  title: "Blog Page",
  type: "document",
  __experimental_actions: ["update", "publish"],
  fieldsets: [
    { name: "empty", title: "Text shown when no posts are published yet" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "emptyStateHeading", title: "Heading", type: "string", fieldset: "empty" }),
    defineField({ name: "emptyStateBody", title: "Body text", type: "text", rows: 3, fieldset: "empty" }),
    defineField({ name: "metaTitle", title: "Browser tab title", type: "string", fieldset: "seo" }),
    defineField({ name: "metaDescription", title: "Search engine description", type: "text", rows: 2, fieldset: "seo" }),
  ],
});
