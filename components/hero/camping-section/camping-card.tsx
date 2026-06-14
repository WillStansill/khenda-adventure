"use client"

import Image from "next/image"
import { ChevronDown } from "lucide-react"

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

interface CampingCardProps {
  option: CampingOption
  isActive: boolean
  isExpanded: boolean
  onHover: () => void
  onLeave: () => void
  onClick: (campingId: string, isArrowClick?: boolean) => void
  isMobile: boolean
}

export default function CampingCard({
  option,
  isActive,
  isExpanded,
  onHover,
  onLeave,
  onClick,
  isMobile,
}: CampingCardProps) {
  return (
    <div
      className={`relative overflow-hidden transition-all duration-700 ease-out flex-1 flex items-center justify-center group
        ${isActive ? "md:flex-[2]" : "md:flex-1"}
        ${isMobile ? (isExpanded ? "min-h-[45vh]" : "min-h-[20vh]") : ""}
      `}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br from-blue-600/0 via-emerald-500/0 to-blue-800/0 transition-all duration-700 ease-out z-10 ${isMobile ? "" : "group-hover:from-blue-600/20 group-hover:via-emerald-500/10 group-hover:to-blue-800/30"}`}
      ></div>

      <div
        className={`absolute inset-0 rounded-lg border-2 border-transparent transition-all duration-700 ease-out z-10 ${isMobile ? "" : "group-hover:border-blue-400/50"}`}
      ></div>

      <div className="absolute inset-0">
        <Image
          src={option.images[0] || "/placeholder.svg"}
          alt={`${option.name} in Bhutan`}
          fill
          className="object-cover brightness-75 transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 group-hover:from-black/40 group-hover:to-black/40 transition-all duration-700 ease-out"></div>
      </div>

      {/* Mobile View */}
      {isMobile ? (
        <div className="relative z-20 text-white w-full p-4">
          <div className="flex justify-between items-center">
            <h2
              className={`text-xl font-bold drop-shadow-lg transition-all duration-500 ${isMobile ? "" : "group-hover:text-blue-200 group-hover:scale-105"}`}
              onClick={() => onClick(option.id)}
            >
              {option.name}
            </h2>
            <button
              className={`p-1 focus:outline-none transition-transform duration-300 ${isMobile ? "" : "group-hover:scale-110"}`}
              onClick={(e) => {
                e.stopPropagation()
                onClick(option.id, true)
              }}
              aria-label={isExpanded ? "Collapse details" : "Expand details"}
            >
              <ChevronDown
                className={`h-5 w-5 transition-all duration-500 ${isMobile ? "" : "group-hover:text-blue-300"} ${isExpanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {/* Always visible tags */}
          <div className="flex gap-2 mt-1">
            <span
              className={`bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full transition-all duration-500 ${isMobile ? "" : "group-hover:bg-blue-500/30 group-hover:border group-hover:border-blue-300/50"}`}
            >
              {option.duration}
            </span>
            <span
              className={`bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full transition-all duration-500 ${isMobile ? "" : "group-hover:bg-blue-500/30 group-hover:border group-hover:border-blue-300/50"}`}
            >
              {option.amenities}
            </span>
          </div>

          {/* Expanded content */}
          <div
            className={`overflow-hidden transition-all duration-700 ease-out mt-3
              ${isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
            `}
          >
            <div
              className={`bg-black/30 backdrop-blur-sm p-3 rounded-lg transition-all duration-500 ${isMobile ? "" : "group-hover:bg-blue-900/40"}`}
            >
              <p className="text-sm">{option.description}</p>
            </div>

            <div className="text-center mt-3">
              <span
                className={`bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1 inline-block text-sm transition-all duration-500 cursor-pointer ${isMobile ? "" : "group-hover:bg-blue-500/40 group-hover:scale-105 group-hover:shadow-lg"}`}
                onClick={() => onClick(option.id)}
              >
                Tap for details
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Desktop View */
        <div
          className="relative z-20 text-white text-center p-4 md:p-8 transition-all duration-500 cursor-pointer w-full h-full flex flex-col justify-center"
          onClick={() => onClick(option.id)}
        >
          <h2 className="text-xl md:text-4xl font-bold mb-2 drop-shadow-lg transition-all duration-500 group-hover:text-blue-200 group-hover:scale-105">
            {option.name}
          </h2>

          {/* Always visible info */}
          <div className="flex justify-center gap-2 md:gap-4 mb-2 md:mb-4">
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs md:text-sm font-medium px-2 py-0.5 rounded-full group-hover:bg-blue-500/40 group-hover:border group-hover:border-blue-300/50 transition-all duration-500">
              {option.duration}
            </span>
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs md:text-sm font-medium px-2 py-0.5 rounded-full group-hover:bg-blue-500/40 group-hover:border group-hover:border-blue-300/50 transition-all duration-500">
              {option.amenities}
            </span>
          </div>

          {/* Description - visible on hover for desktop */}
          <div
            className={`transition-all duration-700 ease-out overflow-hidden 
              ${isActive ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
            `}
          >
            <p className="mb-3 max-w-xs mx-auto drop-shadow-md bg-black/30 backdrop-blur-sm p-2 md:p-3 rounded-lg text-xs md:text-base group-hover:bg-blue-900/40 transition-all duration-500">
              {option.description}
            </p>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
          </div>
        </div>
      )}
    </div>
  )
}
