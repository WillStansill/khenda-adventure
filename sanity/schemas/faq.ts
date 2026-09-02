import { defineField, defineType } from "sanity"
import { BookIcon } from "@sanity/icons"

export default defineType({
  name: "faq",
  title: "Question & answer",
  type: "document",
  icon: BookIcon,
  fields: [
    defineField({
      name: "question",
      title: "Question",
      description: 'As a guest would ask it. Example: "Do I need to know how to swim?"',
      type: "string",
      validation: (Rule) => Rule.required().error("Write the question."),
    }),
    defineField({
      name: "answer",
      title: "Answer",
      description: "Plain, friendly language. A few sentences is perfect.",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().error("Write the answer."),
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
    select: { title: "question", active: "active" },
    prepare({ title, active }) {
      return { title, subtitle: active === false ? "HIDDEN" : undefined }
    },
  },
})
