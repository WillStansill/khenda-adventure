"use client"

import { useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { Clock, Users, Gauge, ArrowRight, Waves, Mountain, Fish, Tent, Sparkles } from "lucide-react"
import { imageUrl } from "@/sanity/image"
import type { Trip, TripType } from "@/sanity/queries"

type DisplayTrip = {
  _id: string
  name: string
  slug: string
  tripType: TripType
  price: number
  priceSuffix?: string
  duration: string
  difficulty: string
  shortDescription: string
  imageSrc: string
  minPeople: number
  maxPeople: number
}

// ----- Fallback data — used until Sanity is seeded -----
const FALLBACK_TRIPS: DisplayTrip[] = [
  {
    _id: "royal-manas",
    name: "Royal Manas Rafting",
    slug: "royal-manas",
    tripType: "rafting",
    price: 150,
    priceSuffix: "per person",
    duration: "1 day",
    difficulty: "Moderate",
    shortDescription:
      "A thrilling day on pristine waters inside Royal Manas National Park — Bhutan's oldest protected wilderness.",
    imageSrc: "/images/royal-manas.jpeg",
    minPeople: 2,
    maxPeople: 8,
  },
  {
    _id: "panbang-day",
    name: "Panbang Day Float",
    slug: "panbang-day",
    tripType: "rafting",
    price: 75,
    priceSuffix: "per person",
    duration: "Half day",
    difficulty: "Easy",
    shortDescription:
      "A gentle half-day float for families and first-timers — prayer flags, clear water, and local stories.",
    imageSrc: "/images/panbang-bridge.jpeg",
    minPeople: 2,
    maxPeople: 12,
  },
  {
    _id: "drangme",
    name: "Drangme River Expedition",
    slug: "drangme",
    tripType: "multi-day",
    price: 450,
    priceSuffix: "per person",
    duration: "3 days",
    difficulty: "Challenging",
    shortDescription:
      "Multi-day river journey along the Drangme Chhu with riverside camping and wildlife under the stars.",
    imageSrc: "/images/drangme-chhu-river.png",
    minPeople: 4,
    maxPeople: 10,
  },
  {
    _id: "mangde",
    name: "Mangde Wilderness",
    slug: "mangde",
    tripType: "multi-day",
    price: 320,
    priceSuffix: "per person",
    duration: "2 days",
    difficulty: "Moderate-Challenging",
    shortDescription:
      "Remote waters of the Mangde Chhu with an overnight wilderness camp deep in the forest.",
    imageSrc: "/images/mangde-chhu-waterfall.png",
    minPeople: 4,
    maxPeople: 8,
  },
  {
    _id: "fishing",
    name: "Golden Mahseer Fishing",
    slug: "fishing",
    tripType: "fishing",
    price: 220,
    priceSuffix: "per person",
    duration: "1 day",
    difficulty: "Moderate",
    shortDescription:
      "Guided catch-and-release pursuit of the legendary Golden Mahseer in crystal-clear Himalayan rivers.",
    imageSrc: "/images/fishing-new1.jpeg",
    minPeople: 1,
    maxPeople: 4,
  },
  {
    _id: "camping",
    name: "Riverside Wilderness Camping",
    slug: "camping",
    tripType: "camping",
    price: 180,
    priceSuffix: "per person, per night",
    duration: "Flexible",
    difficulty: "Easy",
    shortDescription:
      "Fall asleep to the sound of the river. Comfortable riverside camp with local food and stargazing.",
    imageSrc: "/images/riverside-camping1.jpg",
    minPeople: 2,
    maxPeople: 12,
  },
]

const SECTIONS: Array<{
  key: TripType
  label: string
  tagline: string
  icon: typeof Waves
}> = [
  {
    key: "rafting",
    label: "Whitewater Rafting",
    tagline: "Single-day runs through Bhutan's wildest rivers.",
    icon: Waves,
  },
  {
    key: "multi-day",
    label: "Multi-Day Expeditions",
    tagline: "Sleep on the riverbank. Wake to the water.",
    icon: Mountain,
  },
  {
    key: "fishing",
    label: "Fishing",
    tagline: "Catch-and-release for the Golden Mahseer.",
    icon: Fish,
  },
  {
    key: "camping",
    label: "Camping & Lodging",
    tagline: "Riverside basecamps and a roof under the stars.",
    icon: Tent,
  },
  {
    key: "custom",
    label: "Custom Adventures",
    tagline: "Tell us what you're after — we'll build it.",
    icon: Sparkles,
  },
]

type Props = {
  trips?: Trip[]
}

function deriveType(t: Trip): TripType {
  if (t.tripType) return t.tripType
  const blob = `${t.name || ""} ${t.shortDescription || ""}`.toLowerCase()
  if (blob.includes("fish") || blob.includes("mahseer")) return "fishing"
  if (blob.includes("camp")) return "camping"
  const dur = (t.duration || "").toLowerCase()
  if (/(\d+\s*day|\d+\s*night)/.test(dur) && !dur.includes("1 day") && !dur.includes("half"))
    return "multi-day"
  return "rafting"
}

export default function AdventuresSection({ trips }: Props) {
  const items: DisplayTrip[] = useMemo(() => {
    if (trips && trips.length > 0) {
      return trips.map((t) => ({
        _id: t._id,
        name: t.name,
        slug: t.slug,
        tripType: deriveType(t),
        price: t.price,
        priceSuffix: t.priceSuffix,
        duration: t.duration,
        difficulty: t.difficulty,
        shortDescription: t.shortDescription,
        imageSrc: imageUrl(t.image, "/images/homepage.jpeg", { width: 800, height: 600 }),
        minPeople: t.minPeople,
        maxPeople: t.maxPeople,
      }))
    }
    return FALLBACK_TRIPS
  }, [trips])

  const grouped = useMemo(() => {
    const map = new Map<TripType, DisplayTrip[]>()
    for (const sec of SECTIONS) map.set(sec.key, [])
    for (const t of items) {
      if (!map.has(t.tripType)) map.set(t.tripType, [])
      map.get(t.tripType)!.push(t)
    }
    return map
  }, [items])

  return (
    <section
      id="adventures"
      className="py-16 md:py-24 px-4 md:px-8 relative scroll-mt-16 bg-gradient-to-b from-moss-50 via-emerald-50/40 to-earth-50 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 -left-20 w-[420px] h-[420px] rounded-full bg-emerald-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-10 w-[520px] h-[520px] rounded-full bg-blue-200/25 blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-moss-400" />
            <span className="uppercase tracking-[0.3em] text-[11px] md:text-xs font-semibold text-moss-700">
              Our Adventures
            </span>
            <span className="h-px w-8 bg-moss-400" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-earth-900 mb-3 leading-tight">
            Choose your adventure
          </h2>
          <p className="text-earth-700 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Every trip is led by certified local guides who grew up on these
            rivers. Browse by what you're after — rafting, multi-day
            expeditions, fishing, or camping.
          </p>
        </div>

        {/* Category nav */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12 md:mb-16">
          {SECTIONS.map(({ key, label, icon: Icon }) => {
            const count = grouped.get(key)?.length || 0
            if (count === 0) return null
            return (
              <a
                key={key}
                href={`#section-${key}`}
                className="inline-flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 rounded-full bg-white/80 backdrop-blur-sm border border-earth-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-earth-800 hover:text-emerald-800 text-xs md:text-sm font-semibold transition-all"
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
                <span className="text-[10px] md:text-xs px-1.5 py-0.5 rounded-full bg-earth-100 text-earth-600">
                  {count}
                </span>
              </a>
            )
          })}
        </div>

        {/* Sections */}
        <div className="space-y-16 md:space-y-20">
          {SECTIONS.map(({ key, label, tagline, icon: Icon }) => {
            const sectionTrips = grouped.get(key) || []
            if (sectionTrips.length === 0) return null

            return (
              <div key={key} id={`section-${key}`} className="scroll-mt-24">
                {/* Section heading */}
                <div className="flex items-end justify-between gap-4 mb-6 md:mb-8 pb-4 border-b border-earth-200">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 md:w-6 md:h-6 text-emerald-700" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl md:text-3xl font-bold text-earth-900 leading-tight">
                        {label}
                      </h3>
                      <p className="text-earth-600 text-xs md:text-sm mt-0.5">
                        {tagline}
                      </p>
                    </div>
                  </div>
                  <span className="hidden md:inline-block text-xs uppercase tracking-[0.2em] text-earth-500 font-medium whitespace-nowrap">
                    {sectionTrips.length}{" "}
                    {sectionTrips.length === 1 ? "trip" : "trips"}
                  </span>
                </div>

                {/* Trip cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                  {sectionTrips.map((trip, idx) => (
                    <Link
                      key={trip._id}
                      href={`/trips/${trip.slug}`}
                      className="group bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 border border-earth-100/80 flex flex-col"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={trip.imageSrc}
                          alt={trip.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          priority={idx < 2}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-earth-800 shadow-sm flex items-center gap-1.5">
                          <Gauge className="w-3 h-3 text-moss-600" />
                          {trip.difficulty}
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-yellow-400 via-emerald-500 via-blue-500 to-white opacity-90" />
                      </div>

                      <div className="p-5 md:p-6 flex flex-col flex-1">
                        <h4 className="font-serif text-xl md:text-2xl font-bold text-earth-900 mb-2 leading-tight">
                          {trip.name}
                        </h4>
                        <p className="text-earth-700 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                          {trip.shortDescription}
                        </p>

                        <div className="grid grid-cols-2 gap-3 text-xs text-earth-600 mb-5 pb-5 border-b border-earth-100">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-moss-600 flex-shrink-0" />
                            <span>{trip.duration}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-moss-600 flex-shrink-0" />
                            <span>
                              {trip.minPeople}–{trip.maxPeople} guests
                            </span>
                          </div>
                        </div>

                        <div className="flex items-end justify-between">
                          <div>
                            <div className="text-2xl font-bold text-earth-900">
                              ${trip.price}
                              <span className="text-xs font-normal text-earth-500 ml-1">
                                USD
                              </span>
                            </div>
                            {trip.priceSuffix && (
                              <div className="text-xs text-earth-500">
                                {trip.priceSuffix}
                              </div>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 group-hover:text-emerald-900">
                            View details
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Custom adventure callout */}
        <div className="mt-16 md:mt-20 text-center bg-gradient-to-br from-emerald-900 to-moss-800 rounded-3xl p-8 md:p-12 text-white">
          <Sparkles className="w-8 h-8 mx-auto mb-4 text-emerald-300" />
          <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3">
            Don't see the trip you're imagining?
          </h3>
          <p className="text-emerald-100 max-w-xl mx-auto mb-6 text-sm md:text-base leading-relaxed">
            We build custom adventures around what you want — duration, rivers,
            mix of activities, group size. Tell us what you're after.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-white text-emerald-900 hover:bg-emerald-50 px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-colors"
          >
            Build a custom adventure
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
