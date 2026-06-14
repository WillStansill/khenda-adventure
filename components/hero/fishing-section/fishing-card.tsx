"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, ArrowRight, Fish } from "lucide-react"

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

interface FishingCardProps {
  option: FishingOption
  isActive: boolean
  isExpanded: boolean
  onHover: () => void
  onLeave: () => void
  onClick: (fishingId: string, isArrowClick?: boolean) => void
  isMobile: boolean
}

export default function FishingCard({
  option,
  isActive,
  isExpanded,
  onHover,
  onLeave,
  onClick,
  isMobile,
}: FishingCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <div
      className={`relative overflow-hidden transition-all duration-500 ease-in-out flex-1 flex items-center justify-center group
        ${isActive && !isMobile ? "md:flex-[2.5]" : "md:flex-1"}
        ${isMobile ? (isExpanded ? "min-h-[45vh]" : "min-h-[20vh]") : ""}
      `}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={() => !isMobile && onClick(option.id)}
    >
      <div className="absolute inset-0">
        <Image
          src={option.images[0] || "/placeholder.svg"}
          alt={`${option.name} fishing in Bhutan`}
          fill
          className={`object-cover transition-transform duration-700 ease-in-out ${
            isActive && !isMobile ? "scale-105 brightness-90" : "brightness-75"
          } ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setImageLoaded(true)}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>
        <div
          className={`absolute inset-0 bg-blue-500/20 transition-opacity duration-500 ${isActive && !isMobile ? "opacity-100" : "opacity-0"}`}
        ></div>
      </div>

      <div
        className={`absolute inset-0 border-2 border-blue-400/50 transition-opacity duration-500 ${isActive && !isMobile ? "opacity-100" : "opacity-0"}`}
      ></div>

      {/* Mobile View */}
      {isMobile ? (
        <div className="relative z-10 text-white w-full p-4">
          <div className="flex justify-between items-center">
            <h2
              className="text-xl font-bold drop-shadow-lg"
              onClick={(e) => {
                e.stopPropagation()
                onClick(option.id)
              }}
            >
              {option.name}
            </h2>
            <button
              className="p-1 focus:outline-none"
              onClick={(e) => {
                e.stopPropagation()
                onClick(option.id, true)
              }}
              aria-label={isExpanded ? "Collapse details" : "Expand details"}
            >
              <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* Always visible tags */}
          <div className="flex gap-2 mt-1">
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full">
              {option.duration}
            </span>
          </div>

          {/* Expanded content */}
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out mt-3
              ${isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
            `}
          >
            <div className="bg-black/30 backdrop-blur-sm p-3 rounded-lg">
              <p className="text-sm">{option.description}</p>
            </div>

            <div className="text-center mt-3">
              <span
                className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1 inline-block text-sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onClick(option.id)
                }}
              >
                Tap for details
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Desktop View */
        <div className="relative z-10 text-white text-center p-4 md:p-8 transition-opacity duration-300 cursor-pointer w-full h-full flex flex-col justify-center">
          <h2 className="text-xl md:text-4xl font-bold mb-2 drop-shadow-lg">{option.name}</h2>

          {/* Always visible info */}
          <div className="flex justify-center gap-2 md:gap-4 mb-2 md:mb-4">
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs md:text-sm font-medium px-2 py-0.5 rounded-full">
              {option.duration}
            </span>
          </div>

          {/* Description - visible on hover for desktop */}
          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden 
              ${isActive ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
            `}
          >
            <p className="mb-3 max-w-xs mx-auto drop-shadow-md bg-black/30 backdrop-blur-sm p-2 md:p-3 rounded-lg text-xs md:text-base">
              {option.description}
            </p>
            <div
              className={`bg-blue-600/80 backdrop-blur-sm rounded-lg px-4 py-2 inline-flex items-center gap-2 transition-all duration-300 text-sm font-medium shadow-lg border border-blue-400/30 hover:bg-blue-500 hover:scale-105
                ${isActive ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"}
              `}
            >
              <Fish className="h-4 w-4" />
              <span>Discover This Experience</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          <div
            className={`absolute top-4 right-4 transition-all duration-500 ${isActive && !isMobile ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
          >
            <div className="bg-blue-600/90 backdrop-blur-sm rounded-full p-2 animate-pulse">
              <ArrowRight className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
