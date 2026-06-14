"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, ChevronUp, TreePine, Fish, Bird, Mountain, Compass, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { WildernessStat } from "@/sanity/queries"

const ICON_MAP = { tree: TreePine, bird: Bird, fish: Fish, mountain: Mountain } as const

const DEFAULT_WILDLIFE_STATS = [
  {
    icon: TreePine,
    label: "Flora Species",
    count: "558+",
    description: "Diverse plant life",
    examples: [
      "Rhododendron species (national flower)",
      "Magnolia campbellii (pink tulip tree)",
      "Michelia doltsopa (white champaca)",
      "Juglans regia (walnut trees)",
      "Bamboo forests and grasslands",
    ],
  },
  {
    icon: Bird,
    label: "Bird Species",
    count: "489+",
    description: "Avian diversity",
    examples: [
      "Great Hornbill (Buceros bicornis)",
      "White-bellied Heron (critically endangered)",
      "Rufous-necked Hornbill",
      "Oriental Pied Hornbill",
      "Various kingfishers and eagles",
    ],
  },
  {
    icon: Fish,
    label: "Fish Species",
    count: "60+",
    description: "Aquatic life",
    examples: [
      "Golden Mahseer (Tor putitora)",
      "Chocolate Mahseer (Neolissochilus hexagonolepis)",
      "Snow Trout (Schizothorax species)",
      "Himalayan Trout varieties",
    ],
  },
  {
    icon: Mountain,
    label: "Mammal Species",
    count: "65+",
    description: "Wildlife encounters",
    examples: [
      "Royal Bengal Tiger (Panthera tigris)",
      "Asian Elephant (Elephas maximus)",
      "Clouded Leopard (Neofelis nebulosa)",
      "Himalayan Black Bear (Ursus thibetanus)",
      "Golden Langur (Trachypithecus geei)",
    ],
  },
]

const experienceHighlights = [
  {
    title: "Royal Manas National Park",
    subtitle: "Bhutan's Oldest Protected Wilderness",
    description:
      "Discover the crown jewel of Bhutan's conservation efforts, where pristine ecosystems have been protected since 1966.",
    image: "/images/bridge.jpg",
    features: ["UNESCO Biosphere Reserve", "1,057 km² of pristine wilderness", "Critical tiger habitat"],
  },
  {
    title: "Panbang Gateway",
    subtitle: "Your Portal to Adventure",
    description:
      "Experience authentic Bhutanese culture while accessing some of the most biodiverse regions in the Himalayas.",
    image: "/images/panbang-background.jpeg",
    features: ["Traditional village life", "Gateway to Royal Manas", "Cultural immersion"],
  },
  {
    title: "Conservation Through Tourism",
    subtitle: "Protecting Paradise Together",
    description:
      "Your adventure directly supports local communities and conservation efforts in this UNESCO World Heritage region.",
    image: "/images/manas-river.jpg",
    features: ["Community-based tourism", "Wildlife protection", "Sustainable practices"],
  },
]

type Props = {
  wildernessStats?: WildernessStat[]
}

export default function BhutanWildernessExperience({ wildernessStats }: Props = {}) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const [expandedSpecies, setExpandedSpecies] = useState<string | null>(null)

  const mergedStats =
    wildernessStats && wildernessStats.length > 0
      ? wildernessStats.map((s) => ({
          icon: ICON_MAP[s.icon || "tree"] || TreePine,
          label: s.label,
          count: s.count,
          description: s.description || "",
          examples: s.examples || [],
        }))
      : DEFAULT_WILDLIFE_STATS

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  const toggleSpecies = (species: string) => {
    setExpandedSpecies(expandedSpecies === species ? null : species)
  }

  return (
    <section id="wilderness" className="scroll-mt-16 py-12 md:py-20 bg-gradient-to-b from-slate-50 to-emerald-50 relative overflow-hidden">
      {/* Background Elements - reduced on mobile */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 md:w-64 h-32 md:h-64 bg-emerald-400 rounded-full blur-3xl animate-[pulse_12s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-20 right-20 w-48 md:w-96 h-48 md:h-96 bg-blue-400 rounded-full blur-3xl animate-[pulse_15s_ease-in-out_infinite]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header Section - mobile optimized */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-emerald-100 to-blue-100 rounded-full mb-4 md:mb-6 group hover:from-emerald-200 hover:to-blue-200 transition-all duration-700 ease-out">
            <Compass className="w-4 md:w-5 h-4 md:h-5 text-emerald-600 mr-2 group-hover:rotate-180 transition-transform duration-1000 ease-out" />
            <span className="text-emerald-800 font-semibold text-sm md:text-base">Wilderness & Culture</span>
          </div>

          <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold text-slate-800 mb-4 md:mb-6 leading-tight px-2">
            Bhutan's Living
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              {" "}
              Wilderness
            </span>
          </h2>

          <p className="text-base md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-4">
            Journey through Royal Manas National Park and the cultural heart of Panbang, where ancient traditions meet
            pristine wilderness in perfect harmony.
          </p>
        </div>

        {/* Wildlife Statistics - mobile grid optimized */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-12 md:mb-16">
          {mergedStats.map((stat, index) => (
            <div key={stat.label} className="relative">
              <div
                className="group bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 text-center hover:bg-white hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-700 ease-out hover:scale-105 border border-emerald-100 hover:border-emerald-300 cursor-pointer"
                style={{ animationDelay: `${index * 200}ms` }}
                onClick={() => toggleSpecies(stat.label)}
              >
                <div className="w-10 md:w-16 h-10 md:h-16 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-2 md:mb-4 group-hover:scale-110 transition-transform duration-500 ease-out">
                  <stat.icon className="w-5 md:w-8 h-5 md:h-8 text-white" />
                </div>
                <div className="text-xl md:text-3xl font-bold text-slate-800 mb-1 md:mb-2 group-hover:text-emerald-600 transition-colors duration-300">
                  {stat.count}
                </div>
                <div className="text-xs md:text-sm font-semibold text-slate-600 mb-1">{stat.label}</div>
                <div className="text-xs text-slate-500 hidden md:block">{stat.description}</div>
                <div className="text-xs text-emerald-600 mt-1 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                  {expandedSpecies === stat.label ? "Tap to Dismiss" : "Click to explore"}
                </div>
              </div>

              {expandedSpecies === stat.label && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-emerald-200 p-4 z-20 animate-in slide-in-from-top-4 duration-500 ease-out">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-slate-800 text-sm">Examples:</h4>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setExpandedSpecies(null)
                      }}
                      className="text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      <ChevronUp className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {stat.examples?.map((example, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <span className="text-xs text-slate-600 leading-relaxed">{example}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Experience Highlights - mobile optimized */}
        <div className="space-y-6 md:space-y-8">
          {experienceHighlights.map((highlight, index) => (
            <div
              key={highlight.title}
              className="group bg-white/90 backdrop-blur-sm rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-700 ease-out border border-emerald-100 hover:border-emerald-300"
            >
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-1/2 relative overflow-hidden">
                  <Image
                    src={highlight.image || "/placeholder.svg"}
                    alt={highlight.title}
                    width={600}
                    height={400}
                    className="w-full h-48 md:h-64 lg:h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/20 to-blue-900/20 group-hover:from-emerald-900/10 group-hover:to-blue-900/10 transition-all duration-700"></div>
                </div>

                <div className="w-full md:w-1/2 p-4 md:p-8 lg:p-12 flex flex-col justify-center">
                  <div className="inline-flex items-center px-3 md:px-4 py-1 md:py-2 bg-gradient-to-r from-emerald-100 to-blue-100 rounded-full mb-3 md:mb-4 w-fit group-hover:from-emerald-200 group-hover:to-blue-200 transition-all duration-500">
                    <Camera className="w-3 md:w-4 h-3 md:h-4 text-emerald-600 mr-2" />
                    <span className="text-xs md:text-sm font-medium text-emerald-800">{highlight.subtitle}</span>
                  </div>

                  <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-800 mb-3 md:mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                    {highlight.title}
                  </h3>

                  <p className="text-sm md:text-base text-slate-600 mb-4 md:mb-6 leading-relaxed">
                    {highlight.description}
                  </p>

                  <div className="space-y-2 mb-4 md:mb-6">
                    {highlight.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-slate-600">
                        <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full mr-3 animate-[pulse_8s_ease-in-out_infinite]"></div>
                        <span className="text-xs md:text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    className="w-full md:w-fit border-emerald-300 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-400 hover:scale-105 transition-all duration-300 group-hover:shadow-lg bg-transparent text-sm md:text-base py-2 md:py-3"
                    onClick={() => toggleSection(highlight.title)}
                  >
                    Learn More
                    {expandedSection === highlight.title ? (
                      <ChevronUp className="ml-2 w-4 h-4" />
                    ) : (
                      <ChevronDown className="ml-2 w-4 h-4" />
                    )}
                  </Button>

                  {expandedSection === highlight.title && (
                    <div className="mt-4 md:mt-6 p-4 md:p-6 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl md:rounded-2xl border border-emerald-200 animate-[fadeIn_500ms_ease-out]">
                      <p className="text-xs md:text-sm lg:text-base text-slate-700 leading-relaxed">
                        {highlight.title === "Royal Manas National Park" &&
                          "Established in 1966, Royal Manas spans 1,057 square kilometers of pristine wilderness. As Bhutan's oldest national park and a UNESCO Biosphere Reserve, it protects critical habitats for tigers, elephants, and over 900 species of flora and fauna. The park's diverse ecosystems range from tropical forests to alpine meadows, creating a biodiversity hotspot of global significance."}
                        {highlight.title === "Panbang Gateway" &&
                          "Nestled at the edge of Royal Manas National Park, Panbang serves as your authentic gateway to Bhutan's wilderness. This traditional village offers glimpses into centuries-old Bhutanese culture while providing access to some of the most biodiverse regions in the Eastern Himalayas. Experience traditional architecture, local customs, and warm hospitality."}
                        {highlight.title === "Conservation Through Tourism" &&
                          "Your adventure directly supports local communities and conservation efforts. Through community-based tourism initiatives, we ensure that your visit contributes to wildlife protection, habitat preservation, and sustainable livelihoods for local families. Every journey helps protect this UNESCO World Heritage region for future generations."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
