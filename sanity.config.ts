"use client"

/**
 * Sanity Studio configuration — the "Website Editor" at /studio.
 *
 * Designed for a non-technical team. Everything a developer would want
 * (GROQ playground, releases, scheduled publishing, tasks, Sanity news)
 * is switched off so the editor only shows what the owner needs.
 */

import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { dataset, projectId } from "./sanity/env"
import { schemaTypes } from "./sanity/schemas"
import { structure } from "./sanity/structure"

/** Documents that exist exactly once (no create / delete / duplicate). */
const SINGLETONS = new Set(["siteSettings", "announcement"])

export default defineConfig({
  basePath: "/studio",
  name: "khenda-adventures",
  title: "Khenda Adventures — Website Editor",
  projectId,
  dataset,

  schema: {
    types: schemaTypes,
    // Hide singletons from the global "+ Create" menu.
    templates: (templates) => templates.filter((t) => !SINGLETONS.has(t.schemaType)),
  },

  plugins: [structureTool({ structure })],

  // Turn off developer / enterprise features that only add confusion.
  tasks: { enabled: false },
  scheduledPublishing: { enabled: false },
  releases: { enabled: false },
  announcements: { enabled: false },

  document: {
    // Singletons: only allow Publish / Discard / Restore — never Delete or Duplicate.
    actions: (prev, { schemaType }) =>
      SINGLETONS.has(schemaType)
        ? prev.filter(({ action }) =>
            action ? ["publish", "discardChanges", "restore"].includes(action) : false
          )
        : prev,
  },
})
