import { defineField, defineType } from "sanity";

export default defineType({
  name: "servicesPage",
  title: "Services Page",
  type: "document",
  __experimental_actions: ["update", "publish"],
  fieldsets: [
    { name: "intro", title: "Page intro" },
    { name: "whereWeInstall", title: "\"Where we install\" cards" },
    { name: "whatFilmDoes", title: "\"What the film does\" cards" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "introHeading", title: "Heading", type: "string", fieldset: "intro" }),
    defineField({ name: "introBody", title: "Body paragraph", type: "text", rows: 4, fieldset: "intro" }),
    defineField({ name: "heroImage", title: "Photo", type: "image", options: { hotspot: true }, fieldset: "intro" }),

    defineField({ name: "residentialWindowsTitle", title: "Card 1 - title", type: "string", fieldset: "whereWeInstall" }),
    defineField({ name: "residentialWindowsBody", title: "Card 1 - body", type: "text", rows: 2, fieldset: "whereWeInstall" }),
    defineField({ name: "patioDoorsTitle", title: "Card 2 - title", type: "string", fieldset: "whereWeInstall" }),
    defineField({ name: "patioDoorsBody", title: "Card 2 - body", type: "text", rows: 2, fieldset: "whereWeInstall" }),
    defineField({ name: "commercialStorefrontsTitle", title: "Card 3 - title", type: "string", fieldset: "whereWeInstall" }),
    defineField({ name: "commercialStorefrontsBody", title: "Card 3 - body", type: "text", rows: 2, fieldset: "whereWeInstall" }),

    defineField({ name: "heatReductionTitle", title: "Card 1 - title", type: "string", fieldset: "whatFilmDoes" }),
    defineField({ name: "heatReductionBody", title: "Card 1 - body", type: "text", rows: 2, fieldset: "whatFilmDoes" }),
    defineField({ name: "uvProtectionTitle", title: "Card 2 - title", type: "string", fieldset: "whatFilmDoes" }),
    defineField({ name: "uvProtectionBody", title: "Card 2 - body", type: "text", rows: 2, fieldset: "whatFilmDoes" }),
    defineField({ name: "privacyTitle", title: "Card 3 - title", type: "string", fieldset: "whatFilmDoes" }),
    defineField({ name: "privacyBody", title: "Card 3 - body", type: "text", rows: 2, fieldset: "whatFilmDoes" }),
    defineField({ name: "aestheticsTitle", title: "Card 4 - title", type: "string", fieldset: "whatFilmDoes" }),
    defineField({ name: "aestheticsBody", title: "Card 4 - body", type: "text", rows: 2, fieldset: "whatFilmDoes" }),

    defineField({ name: "metaTitle", title: "Browser tab title", type: "string", fieldset: "seo" }),
    defineField({ name: "metaDescription", title: "Search engine description", type: "text", rows: 2, fieldset: "seo" }),
  ],
});
