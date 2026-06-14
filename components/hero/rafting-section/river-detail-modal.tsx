"use client"

import type React from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChevronLeft, X } from "lucide-react"

interface River {
  id: string
  name: string
  images: string[]
  class: string
  duration: string
  description: string
  details: string
  highlights: string[]
  mapEmbed: string
}

interface RiverDetailModalProps {
  isOpen: boolean
  onClose: () => void
  river: River | undefined
  isMobile: boolean
}

export default function RiverDetailModal({ isOpen, onClose, river, isMobile }: RiverDetailModalProps) {
  if (!river) return null

  // Scroll to booking section
  const scrollToBooking = (e: React.MouseEvent) => {
    e.preventDefault()
    onClose()

    // Small delay to ensure modal closes first
    setTimeout(() => {
      const bookingSection = document.getElementById("booking")
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" })
      }
    }, 100)
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={`${isMobile ? "max-w-[95%] p-4" : "sm:max-w-[700px] p-6"} max-h-[90vh] overflow-y-auto`}
      >
        <DialogHeader>
          <DialogTitle className={`${isMobile ? "text-xl" : "text-2xl"} text-emerald-800`}>{river.name}</DialogTitle>
        </DialogHeader>

        <div className={`relative ${isMobile ? "h-52" : "h-64 md:h-72"} mb-4 rounded-md overflow-hidden`}>
          <Image
            src={river.images[0] || "/placeholder.svg"}
            alt={`${river.name} - Rafting adventure in Bhutan`}
            fill
            className="object-cover"
            unoptimized={river.images[0].startsWith("https://")}
          />
        </div>

        {/* Mobile-optimized content */}
        {isMobile ? (
          <div className="space-y-4">
            {/* Trip Details - Compact for mobile */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {river.duration}
              </span>
              <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {river.class}
              </span>
            </div>

            {/* Description - Enhanced for mobile */}
            <div className="bg-gray-50 p-3 rounded-lg text-sm">
              <p className="text-stone-700">{river.description}</p>
            </div>

            {/* Formatted river details based on which river is selected */}
            <div className="bg-gray-50 p-3 rounded-lg">
              {river.id === "royal-manas" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🌿</span>
                    <h3 className="text-base font-semibold text-emerald-800">Royal Manas River</h3>
                  </div>
                  <div className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-md inline-block text-xs">
                    Beginner-Friendly | Class II–III
                  </div>
                  <p className="text-xs text-stone-700">
                    Perfect for: Families, wildlife lovers, and those seeking a relaxed journey
                  </p>
                  <p className="text-xs text-stone-700">
                    Rapids: Gentle Class II–III, with smooth stretches for soaking in the scenery
                  </p>
                  <p className="text-xs text-stone-700 border-l-2 border-emerald-200 pl-2 italic">
                    Whether you float for half a day or join a full expedition, the Manas is all about beauty, culture,
                    and calm adventure.
                  </p>
                </div>
              )}

              {river.id === "drangme-chhu" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🌄</span>
                    <h3 className="text-base font-semibold text-blue-800">Drangme Chhu River</h3>
                  </div>
                  <div className="bg-blue-50 text-blue-800 px-3 py-1 rounded-md inline-block text-xs">
                    Expedition River | Class III+–IV
                  </div>
                  <p className="text-xs text-stone-700">Ideal for: Strong intermediates and experienced paddlers</p>
                  <p className="text-xs text-stone-700">Rapids: Adventurous yet manageable Class III+–IV</p>
                  <p className="text-xs text-stone-700 border-l-2 border-blue-200 pl-2 italic">
                    What makes the Drangme special is its blend of remote terrain and nonstop action, linking east
                    Bhutan to the lowland forests.
                  </p>
                </div>
              )}

              {river.id === "mangde-chhu" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">⚡</span>
                    <h3 className="text-base font-semibold text-amber-800">Mangde Chhu River</h3>
                  </div>
                  <div className="bg-amber-50 text-amber-800 px-3 py-1 rounded-md inline-block text-xs">
                    Technical + High-Adrenaline | Class IV–IV+
                  </div>
                  <p className="text-xs text-stone-700">Best for: Expert paddlers seeking adrenaline</p>
                  <p className="text-xs text-stone-700">
                    Rapids: Thrilling Class IV–IV+, including the legendary Ema Datshi Canyon
                  </p>
                  <p className="text-xs text-stone-700 border-l-2 border-amber-200 pl-2 italic">
                    The Mangde is a wild and raw playground — big boofs, tight lines, cinematic gorges, and adrenaline
                    in every corner.
                  </p>
                </div>
              )}

              {river.id === "nyera-ama-chhu" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🌊</span>
                    <h3 className="text-base font-semibold text-blue-800">Nyera Ama Chhu (Mo Chhu)</h3>
                  </div>
                  <div className="bg-blue-50 text-blue-800 px-3 py-1 rounded-md inline-block text-xs">
                    Scenic + Cultural | Class II–III
                  </div>
                  <p className="text-xs text-stone-700">Perfect for: Families, photographers, and first-time rafters</p>
                  <p className="text-xs text-stone-700">Rapids: Moderate Class II–III with cultural landmarks</p>
                  <p className="text-xs text-stone-700 border-l-2 border-blue-200 pl-2 italic">
                    Float past Punakha Dzong and through terraced fields in this uniquely Bhutanese rafting experience.
                  </p>
                </div>
              )}
            </div>

            {/* Highlights - Compact grid for mobile */}
            <div>
              <h4 className="text-xs font-medium text-earth-600 mb-2">HIGHLIGHTS</h4>
              <div className="flex flex-wrap gap-1.5">
                {river.highlights.map((highlight, index) => (
                  <span
                    key={index}
                    className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1"></span>
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-2">
              <Button
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm py-2"
                onClick={scrollToBooking}
              >
                Book This Adventure
              </Button>

              <button
                className="text-xs text-earth-600 hover:text-earth-800 flex items-center justify-center"
                onClick={onClose}
              >
                <ChevronLeft className="h-3 w-3 mr-1" /> Back to rivers
              </button>
            </div>
          </div>
        ) : (
          /* Desktop version */
          <>
            {/* Trip Details */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-earth-600 mb-2">Trip Details</h4>
              <div className="flex gap-4">
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {river.duration}
                </span>
                <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {river.class}
                </span>
              </div>
            </div>

            {/* Highlights */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-earth-600 mb-2">Highlights</h4>
              <div className="flex flex-wrap gap-2">
                {river.highlights.map((highlight, index) => (
                  <span
                    key={index}
                    className="bg-emerald-100 text-emerald-800 text-xs font-medium px-2.5 py-1.5 rounded-full flex items-center"
                  >
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-1.5"></span>
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-earth-200 my-4"></div>

            {/* Description with animation - Formatted for better readability */}
            <div className="animate-fadeIn space-y-4">
              {river.id === "royal-manas" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🌿</span>
                    <h3 className="text-xl font-semibold text-emerald-800">Royal Manas River</h3>
                  </div>
                  <div className="bg-emerald-50 text-emerald-800 px-4 py-2 rounded-md inline-block mb-4">
                    Beginner-Friendly | Class II–III
                  </div>

                  <p className="text-stone-700">
                    The Manas River flows through the lush Royal Manas National Park and offers Bhutan's most
                    beginner-friendly rafting experience.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h4 className="font-medium text-emerald-700 mb-2">Perfect for:</h4>
                      <p className="text-stone-600">Families, wildlife lovers, and those seeking a relaxed journey</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md">
                      <h4 className="font-medium text-emerald-700 mb-2">Rapids:</h4>
                      <p className="text-stone-600">
                        Gentle Class II–III, with smooth stretches for soaking in the scenery
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md md:col-span-2">
                      <h4 className="font-medium text-emerald-700 mb-2">Highlights:</h4>
                      <p className="text-stone-600">
                        Traditional villages, suspension bridges, dense jungle, and rare bird sightings
                      </p>
                    </div>
                  </div>

                  <p className="text-stone-700 border-l-4 border-emerald-200 pl-4 italic">
                    Whether you float for half a day or join a full expedition, the Manas is all about beauty, culture,
                    and calm adventure. Expect peaceful waters, quiet eddies for fishing, and the chance to deeply
                    connect with Bhutan's wilderness — no intense rapids required.
                  </p>
                </div>
              )}

              {river.id === "drangme-chhu" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🌄</span>
                    <h3 className="text-xl font-semibold text-blue-800">Drangme Chhu River</h3>
                  </div>
                  <div className="bg-blue-50 text-blue-800 px-4 py-2 rounded-md inline-block mb-4">
                    Expedition River | Class III+–IV
                  </div>

                  <p className="text-stone-700">
                    Bhutan's longest and most varied river, the Drangme Chhu, is a dream for adventurous paddlers.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h4 className="font-medium text-blue-700 mb-2">Ideal for:</h4>
                      <p className="text-stone-600">Strong intermediates and experienced paddlers</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md">
                      <h4 className="font-medium text-blue-700 mb-2">Rapids:</h4>
                      <p className="text-stone-600">Adventurous yet manageable Class III+–IV</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md md:col-span-2">
                      <h4 className="font-medium text-blue-700 mb-2">Length:</h4>
                      <p className="text-stone-600">Over 60 km of continuous river</p>
                    </div>
                  </div>

                  <p className="text-stone-700 border-l-4 border-blue-200 pl-4 italic">
                    What makes the Drangme special is its blend of remote terrain and nonstop action. You'll paddle
                    through wide valleys, forested gorges, and cascading wave trains, linking east Bhutan to the lowland
                    forests — with long, scenic days and cultural glimpses throughout. This is the kind of
                    deep-immersion adventure you'll never forget.
                  </p>
                </div>
              )}

              {river.id === "mangde-chhu" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⚡</span>
                    <h3 className="text-xl font-semibold text-amber-800">Mangde Chhu River</h3>
                  </div>
                  <div className="bg-amber-50 text-amber-800 px-4 py-2 rounded-md inline-block mb-4">
                    Technical + High-Adrenaline | Class IV–IV+
                  </div>

                  <p className="text-stone-700">
                    For paddlers craving Bhutan's most technical whitewater, the Mangde Chhu is unmatched.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h4 className="font-medium text-amber-700 mb-2">Best for:</h4>
                      <p className="text-stone-600">Expert paddlers seeking adrenaline</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md">
                      <h4 className="font-medium text-amber-700 mb-2">Rapids:</h4>
                      <p className="text-stone-600">
                        Thrilling Class IV–IV+, including the legendary Ema Datshi Canyon
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md md:col-span-2">
                      <h4 className="font-medium text-amber-700 mb-2">Routes:</h4>
                      <p className="text-stone-600">From short 6 km warm-ups to 29 km multi-day missions</p>
                    </div>
                  </div>

                  <p className="text-stone-700 border-l-4 border-amber-200 pl-4 italic">
                    The Mangde is a wild and raw playground — big boofs, tight lines, cinematic gorges, and adrenaline
                    in every corner. While logistics and access are challenging, the reward is a high-adventure trip
                    deep into one of Bhutan's most powerful landscapes. Not for the faint of heart, but unforgettable
                    for the bold.
                  </p>
                </div>
              )}

              {river.id === "nyera-ama-chhu" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🌊</span>
                    <h3 className="text-xl font-semibold text-blue-800">Nyera Ama Chhu (Mo Chhu)</h3>
                  </div>
                  <div className="bg-blue-50 text-blue-800 px-4 py-2 rounded-md inline-block mb-4">
                    Scenic + Cultural | Class II–III
                  </div>

                  <p className="text-stone-700">
                    Embark on a gently thrilling drift down the emerald-hued Mo Chhu, where glacial-fed waters carve
                    through terraced fields and bamboo groves.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h4 className="font-medium text-blue-700 mb-2">Perfect for:</h4>
                      <p className="text-stone-600">Families, photographers, and first-time rafters alike</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md">
                      <h4 className="font-medium text-blue-700 mb-2">Rapids:</h4>
                      <p className="text-stone-600">
                        Moderate Class II–III that deliver a delightful balance of scenic serenity and splashy adventure
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md md:col-span-2">
                      <h4 className="font-medium text-blue-700 mb-2">Cultural Highlights:</h4>
                      <p className="text-stone-600">
                        Glide past iconic landmarks like Punakha Dzong, perched majestically at the river's confluence
                      </p>
                    </div>
                  </div>

                  <p className="text-stone-700 border-l-4 border-blue-200 pl-4 italic">
                    As your raft carves through the rushing flow, you'll be surrounded by birdsong and farmland framing
                    you. Each rapid brings a playful surge—enough to quicken your pulse but not overwhelm—making this
                    stretch ideal for an elegantly balanced rafting journey you won't soon forget.
                  </p>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex flex-col gap-3">
              {/* Changed to scroll to booking section instead of external link */}
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" onClick={scrollToBooking}>
                Book This Adventure
              </Button>

              <button
                className="text-sm text-earth-600 hover:text-earth-800 flex items-center justify-center"
                onClick={onClose}
              >
                <ChevronLeft className="h-4 w-4 mr-1" /> Back to rivers
              </button>
            </div>
          </>
        )}

        <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}
