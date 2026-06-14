import { defineField, defineType } from "sanity"

export default defineType({
  name: "trip",
  title: "Trip (Adventure)",
  type: "document",
  description:
    "Each trip is one adventure you offer — like Royal Manas rafting, fishing, camping, or custom tours. Add one document here for every adventure you want to show on the website.",
  fields: [
    defineField({
      name: "name",
      title: "Trip Name",
      description:
        'The short name of the trip as guests will see it on the website. Example: "Royal Manas (1-Day Rafting)".',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tripType",
      title: "Trip Type",
      description:
        "Choose the category this trip belongs to. The website groups trips by type so guests can find what they want.",
      type: "string",
      options: {
        list: [
          { title: "Whitewater Rafting (single day)", value: "rafting" },
          { title: "Multi-Day Expedition", value: "multi-day" },
          { title: "Fishing", value: "fishing" },
          { title: "Camping & Lodging", value: "camping" },
          { title: "Custom / Other", value: "custom" },
        ],
        layout: "radio",
      },
      initialValue: "rafting",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Web Address (Slug)",
      description:
        'A short version of the name used in the web link. Tap "Generate" and it will be created automatically from the trip name.',
      type: "slug",
      options: { source: "name", maxLength: 60 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price (USD)",
      description:
        "The price in US Dollars per person for this trip. Just the number — no dollar sign needed. Example: 150.",
      type: "number",
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: "priceSuffix",
      title: "Price Note (optional)",
      description:
        'Any short note to show after the price. Leave empty if not needed. Examples: "per person", "group of 4", "negotiable".',
      type: "string",
      initialValue: "per person",
    }),
    defineField({
      name: "duration",
      title: "Duration",
      description: 'How long the trip takes. Examples: "1 day", "3 days", "Half day", "Flexible".',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "difficulty",
      title: "Difficulty Level",
      description: "How hard the trip is. Helps guests pick the right adventure.",
      type: "string",
      options: {
        list: [
          { title: "Easy — good for beginners and families", value: "Easy" },
          { title: "Moderate — some experience helpful", value: "Moderate" },
          { title: "Moderate-Challenging — needs fitness", value: "Moderate-Challenging" },
          { title: "Challenging — experienced guests only", value: "Challenging" },
          { title: "Your Choice — flexible for custom trips", value: "Your Choice" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description (for trip cards)",
      description:
        "One or two sentences shown on the trip card on the home page. Keep it short — around 150 characters.",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: "longDescription",
      title: "Full Description (for trip detail page)",
      description:
        "The longer description shown when a guest wants to know more. Write as many paragraphs as you like.",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "image",
      title: "Main Trip Photo",
      description:
        "The main photo for this trip. Tap the image area to upload. Use the best photo you have — it's the first thing guests see.",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "gallery",
      title: "Extra Photos (optional)",
      description:
        "Add more photos to show on the trip detail page. You can add as many as you want.",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "minPeople",
      title: "Minimum Group Size",
      description: "The smallest group you will take on this trip. Example: 2.",
      type: "number",
      initialValue: 2,
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "maxPeople",
      title: "Maximum Group Size",
      description: "The largest group you will take on this trip. Example: 8.",
      type: "number",
      initialValue: 8,
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "highlights",
      title: "Trip Highlights (optional)",
      description:
        'Short bullet points shown on the trip page. Example: "Expert local guide", "All meals included". Tap "Add item" for each one.',
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "whatsIncluded",
      title: "What's Included (optional)",
      description:
        'Things the price covers. Example: "Certified guide", "All safety gear", "Meals", "Transport from Panbang". One item per line.',
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "whatToBring",
      title: "What to Bring (optional)",
      description:
        'What guests should bring themselves. Example: "Quick-dry clothes", "Sunscreen", "Water bottle".',
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "itinerary",
      title: "Day-by-Day Itinerary (optional, for multi-day trips)",
      description:
        "If this is a multi-day trip, list what happens each day. Add one entry per day.",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "day", title: "Day", type: "string", description: 'Example: "Day 1"' },
            { name: "title", title: "Title", type: "string", description: 'Example: "Panbang to Royal Manas"' },
            { name: "description", title: "What happens", type: "text", rows: 3 },
          ],
          preview: { select: { title: "day", subtitle: "title" } },
        },
      ],
    }),
    defineField({
      name: "order",
      title: "Display Order",
      description:
        "Controls the order trips appear on the website. Lower numbers show first. If you're not sure, leave as 0.",
      type: "number",
      initialValue: 0,
    }),
    defineField({
      name: "featured",
      title: "Show on Home Page?",
      description:
        "Turn this ON to include this trip in the main Adventures section on the home page. Turn OFF to hide it without deleting.",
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
      subtitle: "duration",
      media: "image",
    },
  },
})
