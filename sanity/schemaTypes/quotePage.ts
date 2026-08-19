import { defineField, defineType } from "sanity";

export default defineType({
  name: "quotePage",
  title: "Quote Page",
  type: "document",
  __experimental_actions: ["update", "publish"],
  fieldsets: [{ name: "seo", title: "SEO" }],
  fields: [
    defineField({ name: "eyebrow", title: "Small label above heading", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({ name: "introText", title: "Intro text", type: "text", rows: 3 }),
    defineField({ name: "sidebarHeading", title: "Sidebar heading", description: "The 'Prefer to talk directly?' box next to the form.", type: "string" }),
    defineField({ name: "sidebarBody", title: "Sidebar body text", type: "text", rows: 2 }),
    defineField({ name: "metaTitle", title: "Browser tab title", type: "string", fieldset: "seo" }),
    defineField({ name: "metaDescription", title: "Search engine description", type: "text", rows: 2, fieldset: "seo" }),
  ],
});
