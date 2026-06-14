import type { StructureResolver } from "sanity/structure"

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Your Website Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.documentTypeListItem("trip").title("Trips (Adventures)"),
      S.documentTypeListItem("guide").title("Guides"),
      S.documentTypeListItem("testimonial").title("Guest Reviews"),
      S.documentTypeListItem("bookedDate").title("Booked Dates"),
    ])
