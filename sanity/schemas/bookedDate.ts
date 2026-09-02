import { defineField, defineType } from "sanity"
import { CalendarIcon } from "@sanity/icons"

export default defineType({
  name: "bookedDate",
  title: "Booked date",
  type: "document",
  icon: CalendarIcon,
  fields: [
    defineField({
      name: "startDate",
      title: "First day",
      description: "Tap to pick the first day that is booked or unavailable.",
      type: "date",
      options: { dateFormat: "D MMM YYYY" },
      validation: (Rule) => Rule.required().error("Pick a date."),
    }),
    defineField({
      name: "endDate",
      title: "Last day (optional)",
      description: "Leave empty if it's just one day. For a 3-day trip, pick the trip's last day.",
      type: "date",
      options: { dateFormat: "D MMM YYYY" },
      validation: (Rule) =>
        Rule.custom((end, ctx) => {
          const start = (ctx.document as { startDate?: string } | undefined)?.startDate
          if (end && start && end < start) return "The last day can't be before the first day."
          return true
        }),
    }),
    defineField({
      name: "label",
      title: "Note to yourself",
      description: 'Guests never see this. Example: "Smith family — Royal Manas" or "Guides on holiday".',
      type: "string",
    }),
    defineField({
      name: "trip",
      title: "Which trip (optional)",
      type: "reference",
      to: [{ type: "trip" }],
    }),
  ],
  orderings: [
    { title: "Newest first", name: "startDateDesc", by: [{ field: "startDate", direction: "desc" }] },
    { title: "Oldest first", name: "startDateAsc", by: [{ field: "startDate", direction: "asc" }] },
  ],
  preview: {
    select: { start: "startDate", end: "endDate", label: "label" },
    prepare({ start, end, label }) {
      const range = end && end !== start ? `${start} → ${end}` : start
      return { title: label || range, subtitle: label ? range : "Blocked on calendar" }
    },
  },
})
