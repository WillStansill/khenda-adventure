/**
 * This route mounts Sanity Studio at /studio.
 * The owner visits https://yoursite.com/studio to edit the website content.
 *
 * This is a server component so it can export `metadata` and `viewport`
 * (required by next-sanity). The actual Studio is loaded in StudioClient
 * below, which carries the "use client" directive.
 */

export { metadata, viewport } from "next-sanity/studio"
export const dynamic = "force-static"

import StudioClient from "./studio-client"

export default function StudioPage() {
  return <StudioClient />
}
