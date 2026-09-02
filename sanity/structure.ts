import type { StructureResolver } from "sanity/structure"
import {
  BookIcon,
  CalendarIcon,
  CogIcon,
  HelpCircleIcon,
  BellIcon,
  StarIcon,
  UsersIcon,
  ActivityIcon,
} from "@sanity/icons"
import { HelpPane } from "./components/HelpPane"

/**
 * The left-hand menu of the editor.
 *
 * Ordered by how often the owner will use each item:
 * daily things first, one-time setup things last.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Website Editor")
    .items([
      // ---- Everyday ---------------------------------------------------
      S.documentTypeListItem("trip")
        .title("Trips & Prices")
        .icon(ActivityIcon)
        .child(
          S.documentTypeList("trip")
            .title("Trips & Prices")
            .defaultOrdering([{ field: "order", direction: "asc" }])
        ),

      S.documentTypeListItem("bookedDate")
        .title("Calendar — Booked Dates")
        .icon(CalendarIcon)
        .child(
          S.documentTypeList("bookedDate")
            .title("Booked Dates")
            .defaultOrdering([{ field: "startDate", direction: "desc" }])
        ),

      S.documentTypeListItem("guide")
        .title("Guides & Team")
        .icon(UsersIcon)
        .child(
          S.documentTypeList("guide")
            .title("Guides & Team")
            .defaultOrdering([{ field: "order", direction: "asc" }])
        ),

      S.documentTypeListItem("testimonial")
        .title("Guest Reviews")
        .icon(StarIcon)
        .child(
          S.documentTypeList("testimonial")
            .title("Guest Reviews")
            .defaultOrdering([{ field: "order", direction: "asc" }])
        ),

      S.documentTypeListItem("faq")
        .title("Questions & Answers (FAQ)")
        .icon(BookIcon)
        .child(
          S.documentTypeList("faq")
            .title("Questions & Answers")
            .defaultOrdering([{ field: "order", direction: "asc" }])
        ),

      S.divider(),

      // ---- Occasional -------------------------------------------------
      S.listItem()
        .title("Notice Banner")
        .id("announcement")
        .icon(BellIcon)
        .child(
          S.document()
            .schemaType("announcement")
            .documentId("announcement")
            .title("Notice Banner")
        ),

      S.listItem()
        .title("Website Info & Contact")
        .id("siteSettings")
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Website Info & Contact")
        ),

      S.divider(),

      // ---- Help -------------------------------------------------------
      S.listItem()
        .title("Help — How to use this")
        .id("help")
        .icon(HelpCircleIcon)
        .child(S.component(HelpPane).title("How to use the Website Editor")),
    ])
