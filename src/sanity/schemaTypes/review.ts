import { defineField, defineType } from "sanity";

export const reviewType = defineType({
  name: "review",
  title: "Recenzia",
  type: "document",
  fields: [
    defineField({
      name: "author",
      title: "Meno klienta",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "source",
      title: "Zdroj recenzie",
      type: "string",
      options: {
        list: [
          { title: "Google", value: "google" },
          { title: "Facebook", value: "facebook" },
        ],
        layout: "radio",
      },
      initialValue: "google",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "rating",
      title: "Hodnotenie (1–5)",
      type: "number",
      initialValue: 5,
      validation: (rule) => rule.min(1).max(5).integer(),
    }),
    defineField({
      name: "vehicleLabel",
      title: "Vozidlo (voliteľné)",
      type: "string",
    }),
    defineField({
      name: "city",
      title: "Mesto / región (voliteľné)",
      type: "string",
    }),
    defineField({
      name: "quote",
      title: "Text recenzie",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Zobraziť na webe",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "author",
      subtitle: "source",
      rating: "rating",
    },
    prepare({ title, subtitle, rating }) {
      const sourceLabel = subtitle === "facebook" ? "Facebook" : "Google";
      return {
        title: title || "Bez mena",
        subtitle: `${sourceLabel} · ${rating ?? 5}/5`,
      };
    },
  },
});
