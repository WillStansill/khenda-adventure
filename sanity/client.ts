import { createClient } from "next-sanity"
import imageUrlBuilder from "@sanity/image-url"
import type { SanityImageSource } from "@sanity/image-url/lib/types/types"
import { apiVersion, dataset, projectId } from "./env"

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === "production",
  perspective: "published",
})

const builder = imageUrlBuilder({ projectId, dataset })

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

/**
 * Safe fetch wrapper — returns `fallback` if Sanity is not configured
 * or the query fails. Keeps the site rendering even before the owner
 * has added any content.
 */
export async function safeFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  fallback: T,
  options: { revalidate?: number } = {}
): Promise<T> {
  if (!projectId || !dataset) return fallback
  try {
    const data = await sanityClient.fetch<T>(query, params, {
      next: { revalidate: options.revalidate ?? 60 },
    })
    return data ?? fallback
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[sanity] fetch failed — using fallback:", err)
    }
    return fallback
  }
}
