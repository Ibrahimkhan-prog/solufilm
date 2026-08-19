import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  __experimental_actions: ["update", "publish"],
  fieldsets: [{ name: "seo", title: "SEO" }],
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({
      name: "bodyText",
      title: "Body text",
      description: "Leave a blank line between paragraphs.",
      type: "text",
      rows: 8,
    }),
    defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),

    defineField({
      name: "milestonesHeading",
      title: "Timeline heading",
      type: "string",
      description: "e.g. 'Our journey' - shown above the timeline. Leave blank for default.",
    }),
    defineField({
      name: "milestones",
      title: "Timeline / Milestones",
      description: "Add one entry per year or event. Leave empty to hide this section entirely.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "milestone",
          fields: [
            defineField({ name: "year", title: "Year", type: "string", description: "e.g. 2022" }),
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
          ],
          preview: {
            select: { title: "title", subtitle: "year" },
          },
        }),
      ],
    }),

    defineField({
      name: "teamHeading",
      title: "Team section heading",
      type: "string",
      description: "e.g. 'Meet the team'. Leave blank for default.",
    }),
    defineField({
      name: "teamMembers",
      title: "Team Members",
      description: "Add one entry per person. Leave empty to hide this section entirely.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "teamMember",
          fields: [
            defineField({ name: "name", title: "Name", type: "string" }),
            defineField({ name: "role", title: "Role", type: "string" }),
            defineField({ name: "photo", title: "Photo", type: "image", options: { hotspot: true } }),
          ],
          preview: {
            select: { title: "name", subtitle: "role", media: "photo" },
          },
        }),
      ],
    }),

    defineField({ name: "metaTitle", title: "Browser tab title", type: "string", fieldset: "seo" }),
    defineField({ name: "metaDescription", title: "Search engine description", type: "text", rows: 2, fieldset: "seo" }),
  ],
});
