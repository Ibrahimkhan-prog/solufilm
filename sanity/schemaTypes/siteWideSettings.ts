import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteWideSettings",
  title: "Site-wide Settings",
  type: "document",
  fieldsets: [
    { name: "contact", title: "Contact info (used across header, footer, quote page, and buttons everywhere)" },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    defineField({ name: "phoneDisplay", title: "Phone number (shown to visitors)", description: "e.g. (438) 523-3526", type: "string", fieldset: "contact" }),
    defineField({ name: "phoneTel", title: "Phone number (for call/text links)", description: "e.g. +14385233526 - digits only, with country code, no spaces or dashes", type: "string", fieldset: "contact" }),
    defineField({ name: "quoteEmail", title: "Quote request email", type: "string", fieldset: "contact" }),
    defineField({
      name: "serviceAreas",
      title: "Service areas",
      description: "Shown in the footer, contact page, and the quote form's area dropdown.",
      type: "array",
      of: [{ type: "string" }],
      fieldset: "contact",
    }),
    defineField({ name: "footerDescription", title: "Footer description text", type: "text", rows: 3, fieldset: "footer" }),
    defineField({
      name: "navServicesLabel",
      title: "Nav label: Services link",
      description: "Links to /services — only the label text is editable, not the destination.",
      type: "string",
      fieldset: "footer",
    }),
    defineField({
      name: "navGalleryLabel",
      title: "Nav label: Gallery link",
      type: "string",
      fieldset: "footer",
    }),
    defineField({
      name: "navBlogLabel",
      title: "Nav label: Blog link",
      type: "string",
      fieldset: "footer",
    }),
    defineField({
      name: "navAboutLabel",
      title: "Nav label: About link",
      type: "string",
      fieldset: "footer",
    }),
  ],
});
  ],
});

