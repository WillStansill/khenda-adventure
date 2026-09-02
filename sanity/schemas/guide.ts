import { defineField, defineType } from "sanity"
import { UsersIcon } from "@sanity/icons"

export default defineType({
  name: "guide",
  title: "Guide",
  type: "document",
  icon: UsersIcon,
  groups: [
    { name: "basics", title: "Basics", default: true },
    { name: "photos", title: "Photos" },
    { name: "about", title: "About them" },
  ],
  fields: [
    // ------------------------------------------------------------ BASICS
    defineField({
      name: "name",
      title: "Full name",
      description: 'Example: "Ugyen Tshering".',
      type: "string",
      group: "basics",
      validation: (Rule) => Rule.required().error("Enter the guide's name."),
    }),
    defineField({
      name: "role",
      title: "Job title",
      description: 'Example: "River Guide", "Founder · Lead Guide", "Logistics".',
      type: "string",
      group: "basics",
      initialValue: "River Guide",
    }),
    defineField({
      name: "active",
      title: "Show on website?",
      description: "Turn OFF to hide this person without deleting them (for example, if they've left).",
      type: "boolean",
      group: "basics",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Position in list",
      description: "Lower numbers show first.",
      type: "number",
      group: "basics",
      initialValue: 0,
    }),
    defineField({
      name: "slug",
      title: "Web address (optional)",
      description: 'Tap "Generate" once. Makes the link to this guide\'s page.',
      type: "slug",
      group: "basics",
      options: { source: "name", maxLength: 60 },
    }),

    // ------------------------------------------------------------ PHOTOS
    defineField({
      name: "photo",
      title: "Main photo",
      description: "A clear, friendly photo. Tall (portrait) photos look best.",
      type: "image",
      group: "photos",
      options: { hotspot: true },
      validation: (Rule) => Rule.required().error("Add a photo."),
    }),
    defineField({
      name: "extraPhotos",
      title: "More photos (optional)",
      description: "Shown on the guide's own page.",
      type: "array",
      group: "photos",
      of: [{ type: "image", options: { hotspot: true } }],
    }),

    // ------------------------------------------------------------ ABOUT
    defineField({
      name: "quote",
      title: "A sentence in their words",
      description: 'Shown on their card. Example: "Every river has its own story."',
      type: "text",
      group: "about",
      rows: 2,
      validation: (Rule) => Rule.required().max(200).error("Add a short quote (up to 200 letters)."),
    }),
    defineField({
      name: "bio",
      title: "About this guide",
      description: "A few sentences: experience, training, what they love about the river.",
      type: "text",
      group: "about",
      rows: 6,
      validation: (Rule) => Rule.required().error("Write a short bio."),
    }),
    defineField({
      name: "certifications",
      title: "Certifications & training",
      description: 'Example: "Whitewater Rescue Technician", "First Aid".',
      type: "array",
      group: "about",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "languages",
      title: "Languages spoken",
      description: 'Example: "English", "Dzongkha", "Khengkha".',
      type: "array",
      group: "about",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "homeVillage",
      title: "Home village (optional)",
      type: "string",
      group: "about",
    }),
    defineField({
      name: "age",
      title: "Age (optional)",
      type: "number",
      group: "about",
    }),
    defineField({
      name: "supportLink",
      title: "Tip link (optional)",
      description: "A payment link where guests can tip this guide. Leave empty to use the company link.",
      type: "url",
      group: "about",
    }),
  ],
  orderings: [
    { title: "Position in list", name: "displayOrder", by: [{ field: "order", direction: "asc" }] },
    { title: "Name A–Z", name: "nameAsc", by: [{ field: "name", direction: "asc" }] },
  ],
  preview: {
    select: { title: "name", role: "role", media: "photo", active: "active" },
    prepare({ title, role, media, active }) {
      return { title, subtitle: [role, active === false ? "HIDDEN" : null].filter(Boolean).join(" · "), media }
    },
  },
})
