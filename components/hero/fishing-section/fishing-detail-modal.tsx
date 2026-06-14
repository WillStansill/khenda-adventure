"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

interface FishingOption {
  id: string
  name: string
  images: string[]
  duration: string
  difficulty: string
  description: string
  details: string
  highlights: string[]
  mapEmbed: string
}

interface FishingDetailModalProps {
  isOpen: boolean
  onClose: () => void
  option: FishingOption
  isMobile: boolean
}

export default function FishingDetailModal({ isOpen, onClose, option, isMobile }: FishingDetailModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [autoplayPaused, setAutoplayPaused] = useState(false)
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Reset image index when modal opens with a new option
  useEffect(() => {
    if (isOpen && option) {
      setCurrentImageIndex(0)
      setAutoplayPaused(false)
    }
  }, [isOpen, option])

  // Clean up autoplay timer
  useEffect(() => {
    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current)
      }
    }
  }, [])

  if (!option) return null

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setAutoplayPaused(true)
    setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? option.images.length - 1 : prevIndex - 1))
  }

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setAutoplayPaused(true)
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % option.images.length)
  }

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
          <DialogTitle className={`${isMobile ? "text-xl" : "text-2xl"} text-emerald-800`}>{option.name}</DialogTitle>
        </DialogHeader>

        {/* Image Carousel */}
        <div
          className={`relative ${isMobile ? "h-52" : "h-64 md:h-72"} mb-4 rounded-md overflow-hidden`}
          onMouseEnter={() => setAutoplayPaused(true)}
          onMouseLeave={() => setAutoplayPaused(false)}
        >
          {option.images.map((image, index) => (
            <div
              key={`image-${index}`}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                currentImageIndex === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`${option.name} - Fishing adventure in Bhutan`}
                fill
                className="object-cover"
              />
            </div>
          ))}

          {/* Navigation controls - only show if there are multiple images */}
          {option.images.length > 1 && (
            <>
              <button
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 z-10"
                onClick={handlePrevImage}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 z-10"
                onClick={handleNextImage}
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Image indicators */}
              <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1 z-10">
                {option.images.map((_, index) => (
                  <button
                    key={`indicator-${index}`}
                    className={`w-2 h-2 rounded-full ${currentImageIndex === index ? "bg-white" : "bg-white/50"}`}
                    onClick={(e) => {
                      e.stopPropagation()
                      setCurrentImageIndex(index)
                      setAutoplayPaused(true)
                    }}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Mobile-optimized content */}
        {isMobile ? (
          <div className="space-y-4">
            {/* Trip Details - Compact for mobile */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {option.duration}
              </span>
              <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {option.difficulty}
              </span>
            </div>

            {/* Description - Enhanced for mobile */}
            <div className="bg-gray-50 p-3 rounded-lg text-sm">
              <p className="text-stone-700">{option.description}</p>
            </div>

            {/* Formatted fishing details */}
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🎣</span>
                  <h3 className="text-base font-semibold text-blue-800">{option.name}</h3>
                </div>
                <div className="bg-blue-50 text-blue-800 px-3 py-1 rounded-md inline-block text-xs">
                  {option.difficulty} | {option.duration}
                </div>
                <p className="text-xs text-stone-700">
                  Target Species: Golden Mahseer, Chocolate Mahseer, and various local fish
                </p>
                <p className="text-xs text-stone-700 border-l-2 border-blue-200 pl-2 italic">
                  Experience the thrill of fishing in Bhutan's pristine waters with expert guides and the chance to
                  catch the legendary Golden Mahseer.
                </p>
              </div>
            </div>

            {/* Highlights - Compact grid for mobile */}
            <div>
              <h4 className="text-xs font-medium text-earth-600 mb-2">HIGHLIGHTS</h4>
              <div className="flex flex-wrap gap-1.5">
                {option.highlights.map((highlight, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-1"></span>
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
                <ChevronLeft className="h-3 w-3 mr-1" /> Back to fishing options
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
                  {option.duration}
                </span>
                <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {option.difficulty}
                </span>
              </div>
            </div>

            {/* Highlights */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-earth-600 mb-2">Highlights</h4>
              <div className="flex flex-wrap gap-2">
                {option.highlights.map((highlight, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1.5 rounded-full flex items-center"
                  >
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-1.5"></span>
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-earth-200 my-4"></div>

            {/* Description with animation */}
            <div className="animate-fadeIn space-y-4">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🎣</span>
                  <h3 className="text-xl font-semibold text-blue-800">{option.name}</h3>
                </div>
                <div className="bg-blue-50 text-blue-800 px-4 py-2 rounded-md inline-block mb-4">
                  {option.difficulty} | {option.duration}
                </div>

                <p className="text-stone-700">{option.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-gray-50 p-4 rounded-md">
                    <h4 className="font-medium text-blue-700 mb-2">Target Species:</h4>
                    <p className="text-stone-600">Golden Mahseer, Chocolate Mahseer, and various local fish</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-md">
                    <h4 className="font-medium text-blue-700 mb-2">Equipment:</h4>
                    <p className="text-stone-600">All fishing gear provided, including rods, reels, and flies</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-md md:col-span-2">
                    <h4 className="font-medium text-blue-700 mb-2">Experience Level:</h4>
                    <p className="text-stone-600">
                      {option.difficulty === "Beginner-Friendly" &&
                        "No prior experience necessary, perfect for first-time anglers"}
                      {option.difficulty === "Intermediate" && "Some fishing experience recommended but not required"}
                      {option.difficulty === "Advanced" &&
                        "Previous fishing experience recommended for maximum enjoyment"}
                      {option.difficulty === "Expert" &&
                        "Designed for experienced anglers seeking the ultimate challenge"}
                    </p>
                  </div>
                </div>

                <p className="text-stone-700 border-l-4 border-blue-200 pl-4 italic">
                  All fishing is catch-and-release to preserve Bhutan's pristine aquatic ecosystems. Our expert guides
                  will help you perfect your technique while teaching you about the local environment and fish species.
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex flex-col gap-3">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" onClick={scrollToBooking}>
                Book This Adventure
              </Button>

              <button
                className="text-sm text-earth-600 hover:text-earth-800 flex items-center justify-center"
                onClick={onClose}
              >
                <ChevronLeft className="h-4 w-4 mr-1" /> Back to fishing options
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
