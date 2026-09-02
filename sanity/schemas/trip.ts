import { defineField, defineType } from "sanity"
import { ActivityIcon } from "@sanity/icons"

/**
 * One document = one trip you sell.
 * Fields are split into three tabs so the form never feels overwhelming:
 *   Basics  → name, type, price, duration, difficulty, group size, on/off
 *   Photos  → main photo + extra photos
 *   Details → descriptions, highlights, included, bring, itinerary
 */
export default defineType({
  name: "trip",
  title: "Trip",
  type: "document",
  icon: ActivityIcon,
  groups: [
    { name: "basics", title: "Basics", default: true },
    { name: "photos", title: "Photos" },
    { name: "details", title: "Details" },
  ],
  fields: [
    // ------------------------------------------------------------ BASICS
    defineField({
      name: "name",
      title: "Trip name",
      description: 'What guests see. Example: "Royal Manas Rafting".',
      type: "string",
      group: "basics",
      validation: (Rule) => Rule.required().error("Every trip needs a name."),
    }),
    defineField({
      name: "tripType",
      title: "Type of trip",
      description: "The website groups trips by type so guests can find what they want.",
      type: "string",
      group: "basics",
      options: {
        layout: "radio",
        list: [
          { title: "Whitewater rafting — one day or less", value: "rafting" },
          { title: "Multi-day expedition — with camping", value: "multi-day" },
          { title: "Fishing", value: "fishing" },
          { title: "Camping & lodging", value: "camping" },
          { title: "Custom / other", value: "custom" },
        ],
      },
      initialValue: "rafting",
      validation: (Rule) => Rule.required().error("Pick the type of trip."),
    }),
    defineField({
      name: "price",
      title: "Price (US dollars)",
      description: "Just the number. Example: 150",
      type: "number",
      group: "basics",
      validation: (Rule) => Rule.required().min(0).error("Enter a price (0 or more)."),
    }),
    defineField({
      name: "priceSuffix",
      title: "Price is…",
      description: 'Shown under the price. Usually "per person".',
      type: "string",
      group: "basics",
      initialValue: "per person",
      options: {
        list: [
          { title: "per person", value: "per person" },
          { title: "per person, per night", value: "per person, per night" },
          { title: "per group", value: "per group" },
          { title: "starting from", value: "starting from" },
        ],
      },
    }),
    defineField({
      name: "duration",
      title: "How long",
      description: 'Examples: "Half day", "1 day", "3 days", "Flexible".',
      type: "string",
      group: "basics",
      validation: (Rule) => Rule.required().error("Say how long the trip is."),
    }),
    defineField({
      name: "difficulty",
      title: "Difficulty",
      type: "string",
      group: "basics",
      options: {
        layout: "radio",
        list: [
          { title: "Easy — beginners and families", value: "Easy" },
          { title: "Moderate — some experience helps", value: "Moderate" },
          { title: "Moderate to challenging — needs fitness", value: "Moderate-Challenging" },
          { title: "Challenging — experienced guests only", value: "Challenging" },
          { title: "Flexible — depends on the group", value: "Your Choice" },
        ],
      },
      initialValue: "Moderate",
      validation: (Rule) => Rule.required().error("Pick a difficulty."),
    }),
    defineField({
      name: "minPeople",
      title: "Smallest group",
      description: "Fewest guests you'll take. Example: 2",
      type: "number",
      group: "basics",
      initialValue: 2,
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "maxPeople",
      title: "Largest group",
      description: "Most guests you'll take. Example: 8",
      type: "number",
      group: "basics",
      initialValue: 8,
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "featured",
      title: "Show on website?",
      description: "Turn OFF to hide this trip without deleting it (for example, out of season).",
      type: "boolean",
      group: "basics",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Position in list",
      description: "Lower numbers show first. Leave as 0 if you don't mind.",
      type: "number",
      group: "basics",
      initialValue: 0,
    }),
    defineField({
      name: "slug",
      title: "Web address (optional)",
      description:
        'Makes a nicer link, e.g. khendaadventure.com/trips/royal-manas. Tap "Generate" once and forget about it.',
      type: "slug",
      group: "basics",
      options: { source: "name", maxLength: 60 },
    }),

    // ------------------------------------------------------------ PHOTOS
    defineField({
      name: "image",
      title: "Main photo",
      description: "The first thing guests see. Use your best wide (landscape) photo.",
      type: "image",
      group: "photos",
      options: { hotspot: true },
      validation: (Rule) => Rule.required().error("Add a main photo."),
    }),
    defineField({
      name: "gallery",
      title: "More photos (optional)",
      description: "Shown on the trip's own page. Add as many as you like.",
      type: "array",
      group: "photos",
      of: [{ type: "image", options: { hotspot: true } }],
    }),

    // ------------------------------------------------------------ DETAILS
    defineField({
      name: "shortDescription",
      title: "One-line summary",
      description: "One or two sentences shown on the home page card.",
      type: "text",
      group: "details",
      rows: 3,
      validation: (Rule) => Rule.required().max(200).error("Write a short summary (up to 200 letters)."),
    }),
    defineField({
      name: "longDescription",
      title: "Full description",
      description: "The longer story of the trip, shown on the trip's own page. Press Enter for a new paragraph.",
      type: "array",
      group: "details",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "highlights",
      title: "Highlights",
      description: 'Short bullet points. Example: "Class II–III rapids", "Riverside lunch".',
      type: "array",
      group: "details",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "whatsIncluded",
      title: "What's included in the price",
      description: 'Example: "Certified guide", "All safety gear", "Lunch".',
      type: "array",
      group: "details",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "whatToBring",
      title: "What guests should bring",
      description: 'Example: "Quick-dry clothes", "Sunscreen", "Water shoes".',
      type: "array",
      group: "details",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "itinerary",
      title: "Day-by-day plan (multi-day trips)",
      description: "Add one entry for each day.",
      type: "array",
      group: "details",
      of: [
        {
          type: "object",
          fields: [
            { name: "day", title: "Day", type: "string", description: 'Example: "Day 1"' },
            { name: "title", title: "Title", type: "string", description: 'Example: "Panbang to first camp"' },
            { name: "description", title: "What happens", type: "text", rows: 3 },
          ],
          preview: { select: { title: "day", subtitle: "title" } },
        },
      ],
    }),
  ],
  orderings: [
    { title: "Position in list", name: "displayOrder", by: [{ field: "order", direction: "asc" }] },
    { title: "Name A–Z", name: "nameAsc", by: [{ field: "name", direction: "asc" }] },
    { title: "Price, low to high", name: "priceAsc", by: [{ field: "price", direction: "asc" }] },
  ],
  preview: {
    select: { title: "name", price: "price", duration: "duration", media: "image", featured: "featured" },
    prepare({ title, price, duration, media, featured }) {
      const bits = [price != null ? `$${price}` : null, duration, featured === false ? "HIDDEN" : null].filter(Boolean)
      return { title, subtitle: bits.join(" · "), media }
    },
  },
})
