"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

interface CampingOption {
  id: string
  name: string
  images: string[]
  duration: string
  amenities: string
  description: string
  details: string
  highlights: string[]
  mapEmbed: string
  colorTheme?: string
  icon?: string
  accommodationDetails?: string
  mealDetails?: string
  experienceDetails?: string
}

interface CampingDetailModalProps {
  isOpen: boolean
  onClose: () => void
  option: CampingOption | undefined
  isMobile: boolean
}

export default function CampingDetailModal({ isOpen, onClose, option, isMobile }: CampingDetailModalProps) {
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

  // Get the icon for the option type
  const getIcon = () => {
    return option.icon || "🏕️"
  }

  // Get the color theme for the option type
  const getColorTheme = () => {
    return option.colorTheme || "amber"
  }

  const colorTheme = getColorTheme()

  // Get the button text based on the option type
  const getButtonText = () => {
    switch (option.id) {
      case "riverside-retreats":
        return "Book This Accommodation"
      case "wilderness-adventures":
        return "Book This Adventure"
      case "cultural-immersions":
        return "Book This Experience"
      default:
        return "Book Now"
    }
  }

  // Get the back button text based on the option type
  const getBackButtonText = () => {
    switch (option.id) {
      case "riverside-retreats":
        return "Back to accommodation options"
      case "wilderness-adventures":
        return "Back to adventure options"
      case "cultural-immersions":
        return "Back to cultural experiences"
      default:
        return "Back to options"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={`${isMobile ? "max-w-[95%] p-4" : "sm:max-w-[700px] p-6"} max-h-[90vh] overflow-y-auto`}
      >
        <DialogHeader>
          <DialogTitle className={`${isMobile ? "text-xl" : "text-2xl"} text-${colorTheme}-800`}>
            {option.name}
          </DialogTitle>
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
              <Image src={image || "/placeholder.svg"} alt={`${option.name} in Bhutan`} fill className="object-cover" />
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
              <span
                className={`bg-${colorTheme}-100 text-${colorTheme}-800 text-xs font-medium px-2.5 py-0.5 rounded-full`}
              >
                {option.duration}
              </span>
              <span
                className={`bg-${colorTheme}-100 text-${colorTheme}-800 text-xs font-medium px-2.5 py-0.5 rounded-full`}
              >
                {option.amenities}
              </span>
            </div>

            {/* Description - Enhanced for mobile */}
            <div className="bg-gray-50 p-3 rounded-lg text-sm">
              <p className="text-stone-700">{option.description}</p>
            </div>

            {/* Formatted details */}
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{getIcon()}</span>
                  <h3 className={`text-base font-semibold text-${colorTheme}-800`}>{option.name}</h3>
                </div>
                <div className={`bg-${colorTheme}-50 text-${colorTheme}-800 px-3 py-1 rounded-md inline-block text-xs`}>
                  {option.amenities} | {option.duration}
                </div>
                <p className="text-xs text-stone-700 border-l-2 border-${colorTheme}-200 pl-2 italic">
                  {option.id === "riverside-retreats" &&
                    "Experience the perfect blend of comfort and nature with our carefully selected accommodations throughout the Panbang region."}
                  {option.id === "wilderness-adventures" &&
                    "Explore Bhutan's pristine wilderness with our expert guides who will reveal the hidden treasures of this biodiversity hotspot."}
                  {option.id === "cultural-immersions" &&
                    "Immerse yourself in authentic Bhutanese culture through meaningful interactions with local communities and participation in traditional activities."}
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
                    className={`bg-${colorTheme}-100 text-${colorTheme}-800 text-xs px-2 py-1 rounded-full flex items-center`}
                  >
                    <span className={`w-1.5 h-1.5 bg-${colorTheme}-500 rounded-full mr-1`}></span>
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
                {getButtonText()}
              </Button>

              <button
                className="text-xs text-earth-600 hover:text-earth-800 flex items-center justify-center"
                onClick={onClose}
              >
                <ChevronLeft className="h-3 w-3 mr-1" /> {getBackButtonText()}
              </button>
            </div>
          </div>
        ) : (
          /* Desktop version */
          <>
            {/* Trip Details */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-earth-600 mb-2">Details</h4>
              <div className="flex gap-4">
                <span
                  className={`bg-${colorTheme}-100 text-${colorTheme}-800 text-xs font-medium px-2.5 py-0.5 rounded-full`}
                >
                  {option.duration}
                </span>
                <span
                  className={`bg-${colorTheme}-100 text-${colorTheme}-800 text-xs font-medium px-2.5 py-0.5 rounded-full`}
                >
                  {option.amenities}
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
                    className={`bg-${colorTheme}-100 text-${colorTheme}-800 text-xs font-medium px-2.5 py-1.5 rounded-full flex items-center`}
                  >
                    <span className={`w-2 h-2 bg-${colorTheme}-500 rounded-full mr-1.5`}></span>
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
                  <span className="text-2xl">{getIcon()}</span>
                  <h3 className={`text-xl font-semibold text-${colorTheme}-800`}>{option.name}</h3>
                </div>
                <div className={`bg-${colorTheme}-50 text-${colorTheme}-800 px-4 py-2 rounded-md inline-block mb-4`}>
                  {option.amenities} | {option.duration}
                </div>

                <p className="text-stone-700">{option.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-gray-50 p-4 rounded-md">
                    <h4 className={`font-medium text-${colorTheme}-700 mb-2`}>
                      {option.id === "riverside-retreats"
                        ? "Accommodation:"
                        : option.id === "wilderness-adventures"
                          ? "Adventure Type:"
                          : "Cultural Experience:"}
                    </h4>
                    <p className="text-stone-600">{option.accommodationDetails || "Information not available"}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-md">
                    <h4 className={`font-medium text-${colorTheme}-700 mb-2`}>
                      {option.id === "riverside-retreats"
                        ? "Meals:"
                        : option.id === "wilderness-adventures"
                          ? "Provisions:"
                          : "Local Cuisine:"}
                    </h4>
                    <p className="text-stone-600">{option.mealDetails || "Information not available"}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-md md:col-span-2">
                    <h4 className={`font-medium text-${colorTheme}-700 mb-2`}>Experience:</h4>
                    <p className="text-stone-600">{option.experienceDetails || "Information not available"}</p>
                  </div>
                </div>

                <p className={`text-stone-700 border-l-4 border-${colorTheme}-200 pl-4 italic`}>
                  {option.id === "riverside-retreats" &&
                    "All our accommodations are carefully selected to provide authentic experiences while supporting local communities and preserving Bhutan's pristine environment."}
                  {option.id === "wilderness-adventures" &&
                    "Our wilderness journeys are designed to showcase Bhutan's incredible biodiversity while ensuring sustainable practices that protect these pristine environments for generations to come."}
                  {option.id === "cultural-immersions" &&
                    "These cultural experiences provide authentic insights into Bhutanese traditions while directly supporting local communities and helping preserve centuries-old cultural practices."}
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex flex-col gap-3">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" onClick={scrollToBooking}>
                {getButtonText()}
              </Button>

              <button
                className="text-sm text-earth-600 hover:text-earth-800 flex items-center justify-center"
                onClick={onClose}
              >
                <ChevronLeft className="h-4 w-4 mr-1" /> {getBackButtonText()}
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
