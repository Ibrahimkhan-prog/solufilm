import { defineField, defineType } from "sanity";

export default defineType({
  name: "localeText",
  title: "Localized text (paragraph)",
  type: "object",
  fields: [
    defineField({ name: "fr", title: "Français", type: "text", rows: 3 }),
    defineField({ name: "en", title: "English", type: "text", rows: 3 }),
  ],
});
