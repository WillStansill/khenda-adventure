import { defineField, defineType } from "sanity"
import { StarIcon } from "@sanity/icons"
import { COUNTRIES } from "../../lib/countries"

export default defineType({
  name: "testimonial",
  title: "Guest review",
  type: "document",
  icon: StarIcon,
  fields: [
    defineField({
      name: "name",
      title: "Guest's first name",
      description: 'Example: "Tsering".',
      type: "string",
      validation: (Rule) => Rule.required().error("Enter the guest's name."),
    }),
    defineField({
      name: "countryCode",
      title: "Country",
      description: "Where the guest is from. Shows a small flag next to their name.",
      type: "string",
      options: { list: COUNTRIES },
      initialValue: "bt",
      validation: (Rule) => Rule.required().error("Pick a country."),
    }),
    defineField({
      name: "country",
      title: "Country name (optional)",
      description: 'Leave empty — it is filled in from the country above. Only type here if you picked "Other".',
      type: "string",
    }),
    defineField({
      name: "tripLocation",
      title: "Which trip",
      description: 'Example: "Royal Manas", "Fishing", "Camping".',
      type: "string",
    }),
    defineField({
      name: "quote",
      title: "The review",
      description: "What the guest said, in their own words.",
      type: "text",
      rows: 5,
      validation: (Rule) => Rule.required().error("Add the review text."),
    }),
    defineField({
      name: "mobileQuote",
      title: "Shorter version for phones (optional)",
      description: "If the review is long, write a one-sentence version here. Otherwise leave empty.",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "photo",
      title: "Photo",
      description: "A photo from their trip, or of the guest. Shown behind the review.",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required().error("Add a photo."),
    }),
    defineField({
      name: "active",
      title: "Show on website?",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Position in list",
      description: "Lower numbers show first.",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    { title: "Position in list", name: "displayOrder", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "name", code: "countryCode", country: "country", trip: "tripLocation", media: "photo", active: "active" },
    prepare({ title, code, country, trip, media, active }) {
      const countryName = country || COUNTRIES.find((c) => c.value === code)?.title || ""
      return {
        title,
        subtitle: [countryName, trip, active === false ? "HIDDEN" : null].filter(Boolean).join(" · "),
        media,
      }
    },
  },
})
