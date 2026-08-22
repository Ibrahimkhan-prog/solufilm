import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fieldsets: [{ name: "seo", title: "SEO" }],
  fields: [
    defineField({ name: "heading", title: "Heading", type: "localeString" }),
    defineField({
      name: "bodyText",
      title: "Body text",
      description: "Leave a blank line between paragraphs.",
      type: "localeText",
    }),
    defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),

    defineField({
      name: "milestonesHeading",
      title: "Timeline heading",
      type: "localeString",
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
            defineField({ name: "title", title: "Title", type: "localeString" }),
            defineField({ name: "description", title: "Description", type: "localeText" }),
          ],
          preview: {
            select: { title: "title.en", subtitle: "year" },
          },
        }),
      ],
    }),

    defineField({
      name: "teamHeading",
      title: "Team section heading",
      type: "localeString",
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
            defineField({ name: "role", title: "Role", type: "localeString" }),
            defineField({ name: "photo", title: "Photo", type: "image", options: { hotspot: true } }),
          ],
          preview: {
            select: { title: "name", subtitle: "role.en", media: "photo" },
          },
        }),
      ],
    }),

    defineField({ name: "metaTitle", title: "Browser tab title", type: "localeString", fieldset: "seo" }),
    defineField({ name: "metaDescription", title: "Search engine description", type: "localeText", fieldset: "seo" }),
  ],
});
