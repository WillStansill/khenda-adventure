"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Award, Heart, X, Languages, Wrench } from "lucide-react"
import { imageUrl } from "@/sanity/image"
import type { Guide as SanityGuide } from "@/sanity/queries"

type GuideShape = {
  id: string
  name: string
  role: string
  image: string
  needsCropping: boolean
  quote: string
  bio: string
  certifications?: string[]
  languages?: string[]
  supportLink?: string
}

// Fallback guides used if Sanity is empty
const FALLBACK_GUIDES: GuideShape[] = [
  {
    id: "ugyen-tshering",
    name: "Ugyen Tshering",
    role: "Founder · Lead Guide",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Khenda.jpg-RXGC3UlEGkpLbuwu1qavT5I8rVML72.jpeg",
    needsCropping: false,
    quote:
      "Every river has its own character and story. Let me introduce you to the soul of Bhutan's waterways.",
    bio: "Known locally as Khenda, Ugyen is the founder of Khenda Adventure. A Whitewater Rescue Technician since 2012, he previously chaired the River Guides of Panbang.",
    certifications: ["WRT Certified", "12+ yrs guiding"],
    languages: ["English", "Dzongkha", "Khengkha"],
  },
  {
    id: "sangay-dorji",
    name: "Sangay Dorji",
    role: "Senior River Guide",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Sangay%20Dorji.jpg-B6tFs1DT2XGAAhYCsg4effb2eSz1M2.jpeg",
    needsCropping: true,
    quote:
      "The river doesn't just carry water, it carries stories and life. I'm here to help you discover both.",
    bio: "Trained in Nepal as an internationally certified white-water rescuer. Beyond the river, Sangay is a skilled birder, botanist, and naturalist.",
    certifications: ["IRF Certified", "Naturalist"],
    languages: ["English", "Hindi", "Nepali", "Dzongkha", "Khengkha"],
  },
  {
    id: "jamyang-singye",
    name: "Jamyang Singye",
    role: "Logistics · Eco-Tourism Lead",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Singye1.jpg-bbcZQ0AXETrRIhPQnvltsunGMoE6Qq.jpeg",
    needsCropping: true,
    quote: "Bhutan's rivers connect our mountains, valleys, and people. Let me show you their magic.",
    bio: "Known as DODO, a founding member of Khenda Adventure from Bjoka Gewog. Specialist in logistics, ground operations, and community connections.",
    certifications: ["Eco-Tourism Lead", "Founding Member"],
    languages: ["English", "Dzongkha", "Khengkha"],
  },
  {
    id: "rinchen-thupjur",
    name: "Rinchen Thupjur",
    role: "Whitewater Guide",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Rinchen%20Thupjur.jpg-fbAUME1kucgp9iCiXHjeDKNINadNQb.jpeg",
    needsCropping: false,
    quote:
      "I've been rafting these waters since childhood. There's no better way to experience Bhutan.",
    bio: "A founding member of Khenda Adventure. Internationally certified rescuer since 2019 and a cornerstone of Bhutan's whitewater community.",
    certifications: ["IRF Certified", "Founding Member"],
    languages: ["English", "Dzongkha", "Sharchop"],
  },
]

type Props = {
  guides?: SanityGuide[]
  defaultSupportLink?: string
}

export default function GuideCarousel({ guides: sanityGuides, defaultSupportLink }: Props = {}) {
  const [showTipModal, setShowTipModal] = useState(false)

  const guides: GuideShape[] = useMemo(() => {
    if (sanityGuides && sanityGuides.length > 0) {
      return sanityGuides.map((g) => ({
        id: g.slug || g._id,
        name: g.name,
        role: g.role || "River Guide",
        image: imageUrl(g.photo, "/images/guide-photo.jpeg", { width: 800, height: 1000 }),
        needsCropping: false,
        quote: g.quote,
        bio: g.bio,
        certifications: g.certifications || [],
        languages: g.languages || [],
        supportLink: g.supportLink,
      }))
    }
    return FALLBACK_GUIDES
  }, [sanityGuides])

  const openTipModal = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setShowTipModal(true)
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {guides.map((guide) => (
          <Link
            key={guide.id}
            href={`/guides/${guide.id}`}
            prefetch
            className="reveal-card group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 border border-earth-100 flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            {/* Portrait */}
            <div className="relative aspect-[4/5] overflow-hidden bg-earth-100">
              {guide.needsCropping ? (
                <div className="absolute inset-0 overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{ height: "143%", top: 0 }}
                  >
                    <Image
                      src={guide.image}
                      alt={`${guide.name}, ${guide.role}`}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                </div>
              ) : (
                <Image
                  src={guide.image}
                  alt={`${guide.name}, ${guide.role}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              )}
              {/* Bottom gradient for legibility */}
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              {/* Name + role overlaid on photo */}
              <div className="absolute bottom-0 inset-x-0 p-4 md:p-5 text-white">
                <h3 className="font-serif text-lg md:text-xl font-bold leading-tight">
                  {guide.name}
                </h3>
                <p className="text-emerald-200 text-[11px] md:text-xs uppercase tracking-[0.2em] font-medium mt-1">
                  {guide.role}
                </p>
              </div>

              {/* Prayer-flag stripe */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-500 via-yellow-400 via-emerald-500 via-blue-500 to-white opacity-80" />
            </div>

            {/* Body */}
            <div className="p-5 md:p-6 flex flex-col flex-1">
              <p className="text-earth-700 text-sm leading-relaxed mb-4 line-clamp-3">
                {guide.bio}
              </p>

              {/* Cert chips */}
              {guide.certifications && guide.certifications.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {guide.certifications.slice(0, 2).map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] md:text-xs font-medium"
                    >
                      <Award className="w-2.5 h-2.5" />
                      {cert}
                    </span>
                  ))}
                </div>
              )}

              {/* Languages */}
              {guide.languages && guide.languages.length > 0 && (
                <div className="flex items-start gap-1.5 text-[10px] md:text-xs text-earth-500 mb-4">
                  <Languages className="w-3 h-3 mt-0.5 flex-shrink-0" />
                  <span className="leading-snug">{guide.languages.join(" · ")}</span>
                </div>
              )}

              <div className="mt-auto pt-3 border-t border-earth-100 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-xs md:text-sm font-semibold text-moss-700 group-hover:text-emerald-700 transition-colors">
                  Read more
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
                <button
                  type="button"
                  onClick={openTipModal}
                  className="inline-flex items-center gap-1 text-[11px] md:text-xs text-earth-500 hover:text-rose-600 transition-colors relative z-10"
                  title="Tip this guide"
                >
                  <Heart className="w-3.5 h-3.5" />
                  Tip
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Tip — Coming Soon Modal */}
      {showTipModal && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setShowTipModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-sm w-full p-6 md:p-8 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowTipModal(false)}
              className="absolute right-4 top-4 text-earth-400 hover:text-earth-700 transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-100 mb-4">
                <Wrench className="h-7 w-7 text-amber-600" />
              </div>
              <h3 className="font-serif text-xl font-bold text-earth-900 mb-2">
                Tipping is coming soon
              </h3>
              <p className="text-earth-700 text-sm leading-relaxed mb-6">
                Direct guide tipping is still in development. For now, you can
                show appreciation in person at the end of your trip — Khenda
                will make sure it reaches the right guide.
              </p>
              <button
                onClick={() => setShowTipModal(false)}
                className="w-full px-4 py-2.5 bg-emerald-700 text-white rounded-md hover:bg-emerald-800 text-sm font-semibold transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
