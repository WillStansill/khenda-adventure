import { defineField, defineType } from "sanity"
import { BellIcon } from "@sanity/icons"

/**
 * A single notice shown at the top of every page of the website.
 * Use it for seasonal closures, special offers, or urgent updates.
 */
export default defineType({
  name: "announcement",
  title: "Notice banner",
  type: "document",
  icon: BellIcon,
  fields: [
    defineField({
      name: "enabled",
      title: "Show the notice?",
      description: "Turn ON to show the message at the top of the website. Turn OFF to hide it.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "message",
      title: "Message",
      description:
        'Keep it to one sentence. Example: "Closed for monsoon until 15 September — now taking bookings for October."',
      type: "string",
      validation: (Rule) => Rule.max(160).error("Keep the message under 160 letters so it fits on phones."),
    }),
    defineField({
      name: "tone",
      title: "Colour",
      type: "string",
      options: {
        layout: "radio",
        list: [
          { title: "Green — good news, offers", value: "good" },
          { title: "Amber — important, closures, weather", value: "warning" },
          { title: "Blue — general information", value: "info" },
        ],
      },
      initialValue: "info",
    }),
    defineField({
      name: "linkLabel",
      title: "Button text (optional)",
      description: 'Example: "Book October", "WhatsApp us".',
      type: "string",
    }),
    defineField({
      name: "linkUrl",
      title: "Button link (optional)",
      description: 'Where the button goes. Example: "#booking" (the booking form) or a full web address.',
      type: "string",
    }),
  ],
  preview: {
    select: { message: "message", enabled: "enabled" },
    prepare({ message, enabled }) {
      return { title: message || "Notice banner", subtitle: enabled ? "SHOWING on website" : "Hidden" }
    },
  },
})
