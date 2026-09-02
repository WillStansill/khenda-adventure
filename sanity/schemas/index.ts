import type { SchemaTypeDefinition } from "sanity"
import trip from "./trip"
import guide from "./guide"
import testimonial from "./testimonial"
import bookedDate from "./bookedDate"
import faq from "./faq"
import announcement from "./announcement"
import siteSettings from "./siteSettings"

export const schemaTypes: SchemaTypeDefinition[] = [
  trip,
  bookedDate,
  guide,
  testimonial,
  faq,
  announcement,
  siteSettings,
]
