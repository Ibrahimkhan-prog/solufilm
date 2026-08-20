import { defineField, defineType } from "sanity";

export default defineType({
  name: "localeString",
  title: "Localized text (short)",
  type: "object",
  fields: [
    defineField({ name: "fr", title: "Français", type: "string" }),
    defineField({ name: "en", title: "English", type: "string" }),
  ],
});
