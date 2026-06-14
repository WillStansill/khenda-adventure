"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TreePine, Bird, Fish, Leaf, Mountain, ChevronRight, ChevronDown, Shield, Globe, Camera } from "lucide-react"

export default function RoyalManasDiscovery() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const biodiversityStats = [
    { icon: TreePine, label: "Flora Species", count: "558+", color: "text-green-600" },
    { icon: Bird, label: "Bird Species", count: "489+", color: "text-blue-600" },
    { icon: Fish, label: "Fish Species", count: "60+", color: "text-cyan-600" },
    { icon: Leaf, label: "Mammal Species", count: "65+", color: "text-amber-600" },
  ]

  const conservationHighlights = [
    {
      title: "Bhutan's Oldest National Park",
      description: "Established in 1966, Royal Manas represents 65+ years of dedicated conservation",
      icon: Shield,
    },
    {
      title: "UNESCO Biosphere Reserve",
      description: "Recognized globally for its exceptional biodiversity and conservation significance",
      icon: Globe,
    },
    {
      title: "Critical Wildlife Corridor",
      description: "Connects Bhutan and India's protected areas, ensuring genetic diversity",
      icon: Mountain,
    },
  ]

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 to-white pr-[100px]">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-emerald-100 text-emerald-800 hover:bg-emerald-200">Royal Manas National Park</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Adventure in Bhutan's Natural Treasure</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your adventures take place in one of the world's most biodiverse ecosystems, where conservation meets
            unforgettable experiences.
          </p>
        </div>

        {/* Biodiversity Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {biodiversityStats.map((stat, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <CardContent className="p-6 text-center">
                <stat.icon
                  className={`h-12 w-12 mx-auto mb-3 ${stat.color} group-hover:scale-110 transition-transform duration-300`}
                />
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.count}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Conservation Story */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Where Conservation Meets Adventure</h3>
            <div className="space-y-4">
              {conservationHighlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 group hover:bg-emerald-50 p-4 rounded-lg transition-colors duration-300"
                >
                  <highlight.icon className="h-6 w-6 text-emerald-600 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{highlight.title}</h4>
                    <p className="text-gray-600 text-sm">{highlight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg blur opacity-0 group-hover:opacity-25 transition duration-500"></div>
            <Image
              src="/images/manas-river.jpg"
              alt="Royal Manas National Park"
              width={600}
              height={400}
              className="relative rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        {/* Expandable Sections */}
        <div className="space-y-4">
          {/* Wildlife & Ecosystems */}
          <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-0">
              <Button
                variant="ghost"
                className="w-full p-6 justify-between text-left hover:bg-emerald-50 transition-colors duration-300"
                onClick={() => toggleSection("wildlife")}
              >
                <div className="flex items-center space-x-3">
                  <Camera className="h-6 w-6 text-emerald-600" />
                  <span className="text-lg font-semibold">Wildlife & Ecosystems You'll Experience</span>
                </div>
                {expandedSection === "wildlife" ? (
                  <ChevronDown className="h-5 w-5 text-emerald-600" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-emerald-600" />
                )}
              </Button>
              {expandedSection === "wildlife" && (
                <div className="px-6 pb-6 border-t bg-emerald-50/50">
                  <div className="grid md:grid-cols-2 gap-6 mt-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Iconic Wildlife</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Asian Elephants and their migration corridors</li>
                        <li>• Royal Bengal Tigers (camera trap confirmed)</li>
                        <li>• Golden Langurs - Bhutan's endemic primates</li>
                        <li>• Over 60 fish species in pristine rivers</li>
                        <li>• 489+ bird species including rare hornbills</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Diverse Ecosystems</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Tropical and subtropical forests</li>
                        <li>• Riverine grasslands and wetlands</li>
                        <li>• Bamboo forests and sal woodlands</li>
                        <li>• Alpine meadows at higher elevations</li>
                        <li>• Critical wildlife corridors</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Your Impact */}
          <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-0">
              <Button
                variant="ghost"
                className="w-full p-6 justify-between text-left hover:bg-emerald-50 transition-colors duration-300"
                onClick={() => toggleSection("impact")}
              >
                <div className="flex items-center space-x-3">
                  <Shield className="h-6 w-6 text-emerald-600" />
                  <span className="text-lg font-semibold">Your Adventure Supports Conservation</span>
                </div>
                {expandedSection === "impact" ? (
                  <ChevronDown className="h-5 w-5 text-emerald-600" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-emerald-600" />
                )}
              </Button>
              {expandedSection === "impact" && (
                <div className="px-6 pb-6 border-t bg-emerald-50/50">
                  <div className="mt-6">
                    <p className="text-gray-600 mb-4">
                      Every adventure with Khenda Adventures directly contributes to the preservation of this incredible
                      ecosystem. Your visit supports local communities, funds conservation research, and helps maintain
                      the delicate balance that makes Royal Manas a global biodiversity hotspot.
                    </p>
                    <div className="grid md:grid-cols-3 gap-4 mt-4">
                      <div className="text-center p-4 bg-white rounded-lg">
                        <div className="text-2xl font-bold text-emerald-600">65+</div>
                        <div className="text-sm text-gray-600">Years of Protection</div>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg">
                        <div className="text-2xl font-bold text-emerald-600">1,057</div>
                        <div className="text-sm text-gray-600">Square Kilometers</div>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg">
                        <div className="text-2xl font-bold text-emerald-600">100%</div>
                        <div className="text-sm text-gray-600">Eco-Tourism</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
