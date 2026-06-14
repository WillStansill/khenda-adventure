"use client"

import { useState } from "react"

interface ExpandableSection {
  id: string
  title: string
  icon: string
  content: string
  stats?: { label: string; value: string }[]
}

export default function RoyalManasPanbangUnified() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const sections: ExpandableSection[] = [
    {
      id: "biodiversity",
      title: "Wildlife & Ecosystems",
      icon: "🦎",
      content:
        "Royal Manas National Park harbors one of the greatest wildlife diversities in Bhutan. Home to the Royal Bengal tiger, golden langur, clouded leopard, and Asian elephant, this pristine ecosystem spans from tropical monsoon forests to cool broadleaved forests across elevations from 500m to 2,714m.",
      stats: [
        { label: "Flora Species", value: "558" },
        { label: "Bird Species", value: "489" },
        { label: "Mammal Species", value: "65" },
        { label: "Fish Species", value: "60" },
      ],
    },
    {
      id: "conservation",
      title: "Conservation Legacy",
      icon: "🌿",
      content:
        "As Bhutan's oldest national park, Royal Manas forms part of the Transboundary Manas Conservation Area with India. This UNESCO World Heritage landscape serves as a crucial corridor for the Terai-Arc tiger conservation complex, connecting protected areas across Nepal, India, and Southeast Asia.",
      stats: [
        { label: "Park Area", value: "1,057 km²" },
        { label: "Established", value: "1964" },
        { label: "Tiger Conservation Landscape", value: "#37" },
        { label: "Biodiversity Hotspot", value: "Global Top 10" },
      ],
    },
    {
      id: "panbang",
      title: "Panbang Gateway",
      icon: "🏔️",
      content:
        "Panbang serves as your gateway to this remarkable wilderness. From here, access pristine trails like the Zomrong to Gayhati eco-trail and the historic Tiger Trail, where ancient petroglyphs tell stories of human connection to this land spanning millennia.",
      stats: [
        { label: "Eco-trails", value: "2+" },
        { label: "Cultural Sites", value: "Ancient" },
        { label: "Wildlife Viewing", value: "Premium" },
        { label: "Accessibility", value: "Year-round" },
      ],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 pr-[100px]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">Royal Manas & Panbang</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Discover Bhutan's oldest national park and the gateway town that opens doors to one of the world's most
            biodiverse ecosystems
          </p>
        </div>

        {/* Expandable Sections */}
        <div className="grid gap-6 mb-16">
          {sections.map((section) => (
            <div
              key={section.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-700 ease-out cursor-pointer"
              onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-emerald-500/5 to-blue-800/10 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out" />

              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-200 transition-all duration-700 ease-out" />

              <div className="relative z-10 p-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl transform transition-transform duration-500 ease-out group-hover:scale-110">
                      {section.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 transform transition-all duration-500 ease-out group-hover:translate-x-2">
                      {section.title}
                    </h3>
                  </div>
                  <div
                    className={`transform transition-all duration-500 ease-out ${expandedSection === section.id ? "rotate-180" : "rotate-0"}`}
                  >
                    <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <p className="text-slate-600 leading-relaxed mb-6">{section.content}</p>

                {/* Stats Grid */}
                {section.stats && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {section.stats.map((stat, index) => (
                      <div
                        key={index}
                        className="text-center p-4 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-lg transform transition-all duration-500 ease-out hover:scale-105"
                      >
                        <div className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</div>
                        <div className="text-sm text-slate-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                <div
                  className={`overflow-hidden transition-all duration-700 ease-out ${
                    expandedSection === section.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pt-6 border-t border-slate-200">
                    {section.id === "biodiversity" && (
                      <div className="space-y-4">
                        <h4 className="font-semibold text-slate-800">Notable Species</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {[
                            "Royal Bengal Tiger",
                            "Golden Langur",
                            "Clouded Leopard",
                            "Asian Elephant",
                            "White-bellied Heron",
                            "Asiatic Water Buffalo",
                          ].map((species) => (
                            <div key={species} className="bg-emerald-50 px-3 py-2 rounded-lg text-sm text-emerald-800">
                              {species}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {section.id === "conservation" && (
                      <div className="space-y-4">
                        <h4 className="font-semibold text-slate-800">Management Zones</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                            <span className="font-medium">Core Zone</span>
                            <span className="text-blue-600">653 km²</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                            <span className="font-medium">Multiple Use Zone</span>
                            <span className="text-emerald-600">404 km²</span>
                          </div>
                        </div>
                      </div>
                    )}
                    {section.id === "panbang" && (
                      <div className="space-y-4">
                        <h4 className="font-semibold text-slate-800">Available Trails</h4>
                        <div className="space-y-3">
                          <div className="p-4 bg-amber-50 rounded-lg">
                            <h5 className="font-medium text-amber-800">Zomrong to Gayhati Eco-trail</h5>
                            <p className="text-sm text-amber-700 mt-1">
                              2.5km trail with wildlife viewing at saltlicks and waterholes
                            </p>
                          </div>
                          <div className="p-4 bg-orange-50 rounded-lg">
                            <h5 className="font-medium text-orange-800">Tiger Trail</h5>
                            <p className="text-sm text-orange-700 mt-1">
                              2.47km trail featuring ancient petroglyphs and grinding stones
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
