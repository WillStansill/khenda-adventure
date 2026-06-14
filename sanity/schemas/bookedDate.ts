import { defineField, defineType } from "sanity"

export default defineType({
  name: "bookedDate",
  title: "Booked Date (Calendar)",
  type: "document",
  description:
    "Each entry blocks one date on the booking calendar so guests see it is already booked. Add one entry per booked day, or use a date range for multi-day bookings.",
  fields: [
    defineField({
      name: "startDate",
      title: "Start Date (booked from)",
      description:
        "The first day that is booked. Tap to open a date picker. For a single day, just set the start date.",
      type: "date",
      options: { dateFormat: "YYYY-MM-DD" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "End Date (booked until)",
      description:
        "The last day that is booked. Leave empty for a single-day booking. For a 3-day trip, set the last day of the trip here.",
      type: "date",
      options: { dateFormat: "YYYY-MM-DD" },
    }),
    defineField({
      name: "label",
      title: "Label (internal note)",
      description:
        "A short note just for you — not shown to guests. Example: 'Smith family, Royal Manas'. Helps you remember what this booking is.",
      type: "string",
    }),
    defineField({
      name: "trip",
      title: "Linked Trip (optional)",
      description: "Which trip is booked for these dates. Helps you keep track.",
      type: "reference",
      to: [{ type: "trip" }],
    }),
  ],
  orderings: [
    {
      title: "Start Date, Newest First",
      name: "startDateDesc",
      by: [{ field: "startDate", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      start: "startDate",
      end: "endDate",
      label: "label",
    },
    prepare({ start, end, label }) {
      const range = end && end !== start ? `${start} — ${end}` : start
      return {
        title: label || range,
        subtitle: label ? range : "Booked",
      }
    },
  },
})
