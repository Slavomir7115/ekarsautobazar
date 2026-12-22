import { defineField, defineType } from "sanity";

export const handoverType = defineType({
  name: "handover",
  title: "Odovzdanie vozidla",
  type: "document",
  fields: [
    defineField({
      name: "photo",
      title: "Fotka z odovzdávania",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Popis",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "description",
      media: "photo",
    },
  },
});
