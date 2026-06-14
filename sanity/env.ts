/**
 * Sanity environment variables.
 *
 * These come from .env.local (see SETUP.md). If they are missing we fall back
 * to empty strings and the site renders with hardcoded fallback content —
 * that way the site never breaks even before the owner has set up Sanity.
 */
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01"
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || ""
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ""

export const isSanityConfigured = Boolean(projectId && dataset)

if (!isSanityConfigured && typeof window === "undefined" && process.env.NODE_ENV !== "production") {
  // Only log once on server. The site will still render with fallback content.
  // eslint-disable-next-line no-console
  console.warn(
    "[sanity] NEXT_PUBLIC_SANITY_PROJECT_ID / NEXT_PUBLIC_SANITY_DATASET not set — using fallback content. See SETUP.md."
  )
}
