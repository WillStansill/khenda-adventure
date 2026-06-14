import type { SchemaTypeDefinition } from "sanity"
import trip from "./trip"
import guide from "./guide"
import testimonial from "./testimonial"
import bookedDate from "./bookedDate"
import siteSettings from "./siteSettings"

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  trip,
  guide,
  testimonial,
  bookedDate,
]
