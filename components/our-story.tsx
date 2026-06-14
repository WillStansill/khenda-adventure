"use client"

import { useState } from "react"
import Image from "next/image"
import { PortableText } from "@portabletext/react"
import { imageUrl } from "@/sanity/image"
import type { SiteSettings } from "@/sanity/queries"

type Props = {
  settings?: SiteSettings | null
}

const FALLBACK_PARAGRAPHS = [
  "Khenda Adventure is Panbang's premier locally-based rafting company, proudly operating near the iconic Royal Manas National Park. We are dedicated to promoting eco-tourism by offering safe and exhilarating river adventures, guided by internationally certified professionals committed to delivering unforgettable experiences.",
  "We offer white water rafting, kayaking, multi-day river expeditions, fishing trips, recreational floats, wildlife sighting tours, and custom adventures. Whether you're chasing adrenaline or seeking a peaceful glide through Bhutan's wilderness, we promise an experience to remember.",
  "Rooted in community, we aim to make Panbang a hub for responsible, nature-based tourism — connecting people to Bhutan's rivers, culture, and wild beauty.",
]

export default function OurStory({ settings }: Props) {
  const [isHovered, setIsHovered] = useState(false)

  const headline = settings?.storyHeadline || "Our Story"
  const tagline = settings?.storyTagline || "Founded October 2, 2025 — Panbang, Bhutan"
  const photo = imageUrl(settings?.storyImage, "/images/ourstory.jpeg", { width: 900, height: 900 })
  const hasSanityBody = settings?.storyBody && settings.storyBody.length > 0

  return (
    <section id="about" className="py-14 md:py-24 px-4 md:px-8 scroll-mt-16 bg-gradient-to-br from-earth-50 via-amber-50/30 to-moss-50/50 relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-emerald-100/40 blur-3xl -translate-y-1/3 translate-x-1/4" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-amber-100/30 blur-3xl translate-y-1/3 -translate-x-1/4" />
      <div className="relative max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center">
          <div className="space-y-4 md:space-y-6 order-2 md:order-1">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="h-px w-8 bg-moss-400" />
                <span className="uppercase tracking-[0.2em] text-xs font-semibold text-moss-700">
                  About Us
                </span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-earth-900 mb-2 leading-tight">
                {headline}
              </h2>
              <p className="text-moss-600 font-medium text-sm md:text-base">{tagline}</p>
            </div>

            {hasSanityBody ? (
              <div className="prose prose-earth text-earth-700 leading-relaxed text-sm md:text-base space-y-4 [&_p]:my-0">
                <PortableText value={settings!.storyBody as any} />
              </div>
            ) : (
              FALLBACK_PARAGRAPHS.map((p, i) => (
                <p key={i} className="text-earth-700 leading-relaxed text-sm md:text-base">
                  {p}
                </p>
              ))
            )}
          </div>

          <div
            className="relative h-[300px] md:h-[500px] w-full order-1 md:order-2 mb-4 md:mb-0 transition-transform duration-300 hover:scale-[1.02] cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <Image
                src={photo}
                alt="Khenda Adventure team"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9IiM3N2EzNzciLz48L3N2Zz4="
              />
              <div
                className={`absolute inset-0 bg-moss-500/10 transition-opacity duration-300 ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
            <div className="absolute -inset-0.5 rounded-2xl bg-moss-200/50 -z-10 translate-y-1 translate-x-1 blur-sm" />
            <div className="absolute -inset-1 rounded-[18px] bg-earth-800/20 -z-20 translate-y-2 translate-x-2 blur-md" />
          </div>
        </div>
      </div>
    </section>
  )
}
