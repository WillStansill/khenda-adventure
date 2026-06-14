import { defineField, defineType } from "sanity"

export default defineType({
  name: "siteSettings",
  title: "Site Settings (Home Page & Contact)",
  type: "document",
  description:
    "The main settings for your website. Only ONE of these should exist — you just edit this one. Change the hero photo, welcome text, contact info, and biodiversity stats here.",
  fields: [
    // HERO
    defineField({
      name: "heroHeadline",
      title: "Hero Headline (main title)",
      description: "The big headline at the top of the home page. Example: 'Khenda Adventures'.",
      type: "string",
      validation: (Rule) => Rule.required(),
      group: "hero",
    }),
    defineField({
      name: "heroSubheadline",
      title: "Hero Subheadline",
      description: "The smaller line under the headline. Example: 'Eco-tourism rafting in Panbang, Bhutan.'",
      type: "string",
      group: "hero",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Photo (main home page photo)",
      description: "The large photo at the top of the home page. Pick your most beautiful photo here.",
      type: "image",
      options: { hotspot: true },
      group: "hero",
    }),
    defineField({
      name: "heroCtaLabel",
      title: "Hero Button Text",
      description: "The text on the button at the top. Example: 'Book Now', 'Plan Your Adventure'.",
      type: "string",
      initialValue: "Book Now",
      group: "hero",
    }),

    // ABOUT / OUR STORY
    defineField({
      name: "storyHeadline",
      title: "'Our Story' Title",
      description: "The title for the About section. Example: 'Our Story'.",
      type: "string",
      initialValue: "Our Story",
      group: "story",
    }),
    defineField({
      name: "storyTagline",
      title: "'Our Story' Tagline",
      description: "The small line under the title. Example: 'Founded October 2, 2025 — Panbang, Bhutan'.",
      type: "string",
      group: "story",
    }),
    defineField({
      name: "storyBody",
      title: "'Our Story' Text",
      description: "The paragraphs about your company. Tap 'Enter' to make a new paragraph.",
      type: "array",
      of: [{ type: "block" }],
      group: "story",
    }),
    defineField({
      name: "storyImage",
      title: "'Our Story' Photo",
      description: "The photo shown next to the Our Story text.",
      type: "image",
      options: { hotspot: true },
      group: "story",
    }),

    // WILDERNESS STATS
    defineField({
      name: "wildernessStats",
      title: "Wilderness & Wildlife Numbers",
      description:
        "The biodiversity counts shown in the wilderness section (flora, birds, fish, mammals). Update the numbers here if they change.",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", type: "string", title: "Label", description: "Example: 'Bird Species'." },
            { name: "count", type: "string", title: "Count", description: "Example: '489+'." },
            {
              name: "description",
              type: "string",
              title: "Short description",
              description: "Example: 'Avian diversity'.",
            },
            {
              name: "icon",
              type: "string",
              title: "Icon",
              description: "Pick one icon for this stat.",
              options: {
                list: [
                  { title: "Tree (flora)", value: "tree" },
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
              description: "Short list shown when guests tap the stat.",
            },
          ],
          preview: {
            select: { title: "label", subtitle: "count" },
          },
        },
      ],
      group: "wilderness",
    }),

    // CONTACT
    defineField({
      name: "contactEmail",
      title: "Contact Email",
      description: "The email address where guest inquiries will be sent. Example: 'khendaadventure@gmail.com'.",
      type: "string",
      validation: (Rule) => Rule.required().email(),
      group: "contact",
    }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Number (with country code)",
      description:
        "The WhatsApp number guests should message. Include country code, no spaces or symbols. Example: '97517150141'.",
      type: "string",
      validation: (Rule) => Rule.required(),
      group: "contact",
    }),
    defineField({
      name: "addressLines",
      title: "Address Lines",
      description: "Your address, one line at a time. Example line 1: 'Khenda Adventures'. Line 2: 'Panbang, Bhutan'.",
      type: "array",
      of: [{ type: "string" }],
      group: "contact",
    }),

    // SOCIAL
    defineField({
      name: "facebookUrl",
      title: "Facebook Page Link",
      type: "url",
      group: "social",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram Link",
      type: "url",
      group: "social",
    }),
    defineField({
      name: "tiktokUrl",
      title: "TikTok Link",
      type: "url",
      group: "social",
    }),
    defineField({
      name: "youtubeUrl",
      title: "YouTube Link",
      type: "url",
      group: "social",
    }),
    defineField({
      name: "supportLink",
      title: "Default Tip / Support Link",
      description:
        "The default payment link used for guide tips when a guide doesn't have their own link set.",
      type: "url",
      group: "social",
    }),
  ],
  groups: [
    { name: "hero", title: "Home Page Top (Hero)" },
    { name: "story", title: "Our Story" },
    { name: "wilderness", title: "Wilderness Stats" },
    { name: "contact", title: "Contact Info" },
    { name: "social", title: "Social Media Links" },
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
})
