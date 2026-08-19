import { defineField, defineType } from "sanity";

export default defineType({
  name: "beforeAfterPair",
  title: "Before / After Pair",
  type: "document",
  fields: [
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
      description: "Short label shown under the photo pair, e.g. job type or neighborhood.",
    }),
    defineField({
      name: "beforeImage",
      title: "Before Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "afterImage",
      title: "After Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      description: "Lower numbers show first. Leave blank to sort by newest instead.",
    }),
    defineField({
      name: "date",
      title: "Installation date",
      type: "date",
    }),
  ],
  preview: {
    select: { title: "caption", media: "afterImage" },
  },
});
