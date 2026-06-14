import { defineField, defineType } from "sanity"

export default defineType({
  name: "guide",
  title: "Guide (Team Member)",
  type: "document",
  description:
    "One document per guide on your team. These appear in the 'Meet Your Guides' section on the home page.",
  fields: [
    defineField({
      name: "name",
      title: "Guide's Full Name",
      description: "The guide's full name as you want it shown. Example: 'Ugyen Tshering (Khenda)'.",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Web Address (Slug)",
      description: "A short version used in the guide's web link. Tap 'Generate' to create it from the name.",
      type: "slug",
      options: { source: "name", maxLength: 60 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "role",
      title: "Role / Title",
      description: "A short title for the guide. Example: 'River Guide', 'Founder', 'Head Guide'.",
      type: "string",
      initialValue: "River Guide",
    }),
    defineField({
      name: "photo",
      title: "Main Photo",
      description:
        "The main photo shown on the guide card. Tap to upload. A clear, friendly photo works best.",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "extraPhotos",
      title: "Extra Photos (optional)",
      description: "If you add more photos, they will show in a slideshow on the guide card.",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "quote",
      title: "Short Quote",
      description:
        "A one-sentence quote from the guide, shown on their card. Keep it under 150 characters.",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: "bio",
      title: "Full Biography",
      description:
        "The longer bio shown on the guide's detail page. Write about their experience, certifications, and languages.",
      type: "text",
      rows: 8,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "age",
      title: "Age (optional)",
      description: "The guide's age, if you want to show it. Leave empty to hide.",
      type: "number",
    }),
    defineField({
      name: "homeVillage",
      title: "Home Village (optional)",
      description: "The guide's home village or area. Example: 'Dophu village, Panbang Dungkhag'.",
      type: "string",
    }),
    defineField({
      name: "languages",
      title: "Languages Spoken (optional)",
      description: "List each language the guide speaks. Tap 'Add item' for each one.",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "certifications",
      title: "Certifications (optional)",
      description: "List of certifications the guide holds. Example: 'Whitewater Rescue Technician (Nepal, 2012)'.",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "supportLink",
      title: "Tip / Support Link (optional)",
      description:
        "The payment link where guests can leave a tip for this guide. If empty, the default company tip link is used.",
      type: "url",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      description: "Controls the order guides appear. Lower numbers show first.",
      type: "number",
      initialValue: 0,
    }),
    defineField({
      name: "active",
      title: "Show on Website?",
      description: "Turn ON to show this guide on the website. Turn OFF to hide without deleting.",
      type: "boolean",
      initialValue: true,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "displayOrder",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "role",
      media: "photo",
    },
  },
})
