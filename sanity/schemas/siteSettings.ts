import { defineField, defineType } from "sanity"
import { CogIcon } from "@sanity/icons"

/**
 * One document for the whole website: contact details, home-page text,
 * photos, and social links. Split into tabs — most people only ever
 * touch the "Contact" tab.
 */
export default defineType({
  name: "siteSettings",
  title: "Website info & contact",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "contact", title: "Contact", default: true },
    { name: "hero", title: "Home page top" },
    { name: "story", title: "Our Story" },
    { name: "wilderness", title: "Wildlife numbers" },
    { name: "social", title: "Social media" },
  ],
  fields: [
    // ------------------------------------------------------------ CONTACT
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp number",
      description: "Country code + number, digits only. Example: 97517150141",
      type: "string",
      group: "contact",
      validation: (Rule) =>
        Rule.required()
          .regex(/^\d{8,15}$/, { name: "digits", invert: false })
          .error("Digits only, including country code. Example: 97517150141"),
    }),
    defineField({
      name: "contactEmail",
      title: "Email address",
      description: "Booking requests from the website are sent here.",
      type: "string",
      group: "contact",
      validation: (Rule) => Rule.required().email().error("Enter a valid email address."),
    }),
    defineField({
      name: "addressLines",
      title: "Address",
      description: 'One line per item. Example: "Khenda Adventures", then "Panbang, Bhutan".',
      type: "array",
      group: "contact",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "operatingSeason",
      title: "When you're open",
      description: 'Shown in the contact section. Example: "October to May — closed during monsoon".',
      type: "string",
      group: "contact",
    }),

    // ------------------------------------------------------------ HERO
    defineField({
      name: "heroHeadline",
      title: "Big headline — first line",
      description: 'Example: "Wild rivers."',
      type: "string",
      group: "hero",
      initialValue: "Wild rivers.",
    }),
    defineField({
      name: "heroHeadlineAccent",
      title: "Big headline — second line (green)",
      description: 'Example: "Royal Manas."',
      type: "string",
      group: "hero",
      initialValue: "Royal Manas.",
    }),
    defineField({
      name: "heroSubheadline",
      title: "Sentence under the headline",
      type: "string",
      group: "hero",
      initialValue:
        "Locally-led rafting, fishing, and wilderness camping inside Bhutan's oldest national park. Internationally certified guides.",
    }),
    defineField({
      name: "heroImage",
      title: "Background photo",
      description: "The big photo at the top of the home page. Use your most beautiful wide photo.",
      type: "image",
      group: "hero",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroCtaLabel",
      title: "Green button text",
      type: "string",
      group: "hero",
      initialValue: "Explore Adventures",
    }),

    // ------------------------------------------------------------ STORY
    defineField({
      name: "storyHeadline",
      title: "Title",
      type: "string",
      group: "story",
      initialValue: "Our Story",
    }),
    defineField({
      name: "storyTagline",
      title: "Small line under the title",
      description: 'Example: "Founded October 2025 — Panbang, Bhutan".',
      type: "string",
      group: "story",
    }),
    defineField({
      name: "storyBody",
      title: "The story",
      description: "Press Enter for a new paragraph.",
      type: "array",
      group: "story",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "storyImage",
      title: "Photo",
      type: "image",
      group: "story",
      options: { hotspot: true },
    }),

    // ------------------------------------------------------------ WILDERNESS
    defineField({
      name: "wildernessStats",
      title: "Wildlife numbers",
      description: "The counts shown in the wilderness section (plants, birds, fish, mammals).",
      type: "array",
      group: "wilderness",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", type: "string", title: "Name", description: 'Example: "Bird species"' },
            { name: "count", type: "string", title: "Number", description: 'Example: "489+"' },
            { name: "description", type: "string", title: "Short note", description: 'Example: "Recorded in Royal Manas"' },
            {
              name: "icon",
              type: "string",
              title: "Icon",
              options: {
                list: [
                  { title: "Tree (plants)", value: "tree" },
                  { title: "Bird", value: "bird" },
                  { title: "Fish", value: "fish" },
                  { title: "Mountain (mammals)", value: "mountain" },
                ],
              },
            },
            {
              name: "examples",
              type: "array",
              of: [{ type: "string" }],
              title: "Example species (optional)",
            },
          ],
          preview: { select: { title: "label", subtitle: "count" } },
        },
      ],
    }),

    // ------------------------------------------------------------ SOCIAL
    defineField({ name: "facebookUrl", title: "Facebook page", type: "url", group: "social" }),
    defineField({ name: "instagramUrl", title: "Instagram", type: "url", group: "social" }),
    defineField({ name: "tiktokUrl", title: "TikTok", type: "url", group: "social" }),
    defineField({ name: "youtubeUrl", title: "YouTube", type: "url", group: "social" }),
    defineField({
      name: "supportLink",
      title: "Company tip link",
      description: "Used when a guide doesn't have their own tip link.",
      type: "url",
      group: "social",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Website info & contact" }),
  },
})
