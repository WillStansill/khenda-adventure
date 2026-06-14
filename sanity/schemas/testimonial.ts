import { defineField, defineType } from "sanity"

export default defineType({
  name: "testimonial",
  title: "Guest Review",
  type: "document",
  description:
    "Reviews from past guests. These appear in the 'Guest Experiences' section on the home page.",
  fields: [
    defineField({
      name: "name",
      title: "Guest's First Name",
      description: "Just the first name. Example: 'Tsering'.",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "country",
      title: "Country",
      description: "The guest's country. Example: 'Bhutan', 'India', 'United States'.",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "countryCode",
      title: "Country Flag Code",
      description:
        "The 2-letter country code used to show the correct flag. Examples: 'bt' for Bhutan, 'in' for India, 'us' for United States. Always lowercase.",
      type: "string",
      validation: (Rule) => Rule.required().max(2).lowercase(),
    }),
    defineField({
      name: "tripLocation",
      title: "Trip or Location",
      description: "Which trip or area the guest experienced. Example: 'Royal Manas', 'Fishing', 'Luxury Camping'.",
      type: "string",
    }),
    defineField({
      name: "photo",
      title: "Background Photo",
      description:
        "The photo shown behind the review. Can be a photo of the guest, or a photo from their trip. Tap to upload.",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "quote",
      title: "Full Review",
      description: "The full review from the guest. This shows on desktop computers.",
      type: "text",
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "mobileQuote",
      title: "Shorter Review (for phones)",
      description:
        "A shorter version of the review, shown on phones so it fits the screen. Keep it under 150 characters.",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      description: "Controls the order reviews appear. Lower numbers show first.",
      type: "number",
      initialValue: 0,
    }),
    defineField({
      name: "active",
      title: "Show on Website?",
      description: "Turn ON to show this review. Turn OFF to hide without deleting.",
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
      subtitle: "country",
      media: "photo",
    },
  },
})
