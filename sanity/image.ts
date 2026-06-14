import { urlFor } from "./client"
import type { SanityImageSource } from "@sanity/image-url/lib/types/types"

/**
 * Get a usable image URL from a Sanity image, or fall back to a local path.
 * This lets components work whether or not the owner has uploaded the image yet.
 */
export function imageUrl(
  source: SanityImageSource | undefined | null,
  fallback: string,
  opts: { width?: number; height?: number } = {}
): string {
  if (!source) return fallback
  try {
    let b = urlFor(source).auto("format").fit("max")
    if (opts.width) b = b.width(opts.width)
    if (opts.height) b = b.height(opts.height)
    return b.url()
  } catch {
    return fallback
  }
}
