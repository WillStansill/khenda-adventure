"use client"

import type React from "react"

import Image from "next/image"
import { ChevronDown, ArrowRight, Waves } from "lucide-react"

interface River {
  id: string
  name: string
  images: string[]
  difficulty: string
  duration: string
  skillLevel: string
  description: string
  details: string
  highlights: string[]
  mapEmbed: string
}

interface RiverCardProps {
  river: River
  isActive: boolean
  isExpanded: boolean
  onHover: () => void
  onLeave: () => void
  onClick: (riverId: string, isArrowClick?: boolean) => void
  isMobile: boolean
}

export default function RiverCard({
  river,
  isActive,
  isExpanded,
  onHover,
  onLeave,
  onClick,
  isMobile,
}: RiverCardProps) {
  const handleMobileClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!isExpanded) {
      // First click - expand the card
      onClick(river.id, true)
    } else {
      // Second click - open modal
      onClick(river.id, false)
    }
  }

  return (
    <div
      className={`relative overflow-hidden transition-all duration-500 ease-in-out flex-1 flex items-center justify-center group
        ${isActive ? "md:flex-[2]" : "md:flex-1"}
        ${isMobile ? (isExpanded ? "min-h-[45vh]" : "min-h-[20vh]") : ""}
      `}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={isMobile ? handleMobileClick : undefined}
    >
      <div className="absolute inset-0">
        <Image
          src={river.images[0] || "/placeholder.svg"}
          alt={`${river.name} in Bhutan`}
          fill
          className="object-cover brightness-75 transition-transform duration-700 ease-in-out hover:scale-105"
          unoptimized={river.images[0].startsWith("https://")}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>
        {isMobile && isExpanded && (
          <div className="absolute inset-0 bg-emerald-500/20 transition-opacity duration-500 opacity-100"></div>
        )}
        {!isMobile && (
          <div
            className={`absolute inset-0 bg-emerald-500/20 transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-0"}`}
          ></div>
        )}
      </div>

      {isMobile && isExpanded && <div className="absolute inset-0 border-2 border-emerald-400/50 opacity-100"></div>}
      {!isMobile && (
        <div
          className={`absolute inset-0 border-2 border-emerald-400/50 transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-0"}`}
        ></div>
      )}

      {/* Mobile View */}
      {isMobile ? (
        <div className="relative z-10 text-white w-full p-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold drop-shadow-lg">{river.name}</h2>
            <button
              className="p-1 focus:outline-none"
              onClick={(e) => {
                e.stopPropagation()
                onClick(river.id, true)
              }}
              aria-label={isExpanded ? "Collapse details" : "Expand details"}
            >
              <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* Always visible tags */}
          <div className="flex gap-2 mt-1">
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full">
              {river.duration}
            </span>
            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-semibold px-3 py-0.5 rounded-full shadow-lg border border-blue-300/30 animate-pulse">
              {river.difficulty}
            </span>
          </div>

          {/* Expanded content */}
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out mt-3
              ${isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
            `}
          >
            <div className="bg-black/30 backdrop-blur-sm p-3 rounded-lg">
              <p className="text-sm">{river.description}</p>
            </div>

            <div className="text-center mt-3">
              <span className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1 inline-block text-sm cursor-pointer hover:bg-white/30 transition-colors">
                Tap again for details
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Desktop View */
        <div
          className="relative z-10 text-white text-center p-4 md:p-8 transition-opacity duration-300 cursor-pointer w-full h-full flex flex-col justify-center"
          onClick={() => onClick(river.id)}
        >
          <h2 className="text-xl md:text-4xl font-bold mb-2 drop-shadow-lg">{river.name}</h2>

          {/* Always visible info */}
          <div className="flex justify-center gap-2 md:gap-4 mb-2 md:mb-4">
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs md:text-sm font-medium px-2 py-0.5 rounded-full">
              {river.duration}
            </span>
            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs md:text-sm font-bold px-3 py-1 rounded-full shadow-lg border border-blue-300/30 animate-pulse">
              {river.difficulty}
            </span>
          </div>

          {/* Description - visible on hover for desktop */}
          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden 
              ${isActive ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
            `}
          >
            <p className="mb-3 max-w-xs mx-auto drop-shadow-md bg-black/30 backdrop-blur-sm p-2 md:p-3 rounded-lg text-xs md:text-base">
              {river.description}
            </p>
            <div
              className={`bg-emerald-600/80 backdrop-blur-sm rounded-lg px-4 py-2 inline-flex items-center gap-2 transition-all duration-300 text-sm font-medium shadow-lg border border-emerald-400/30 hover:bg-emerald-500 hover:scale-105
                ${isActive ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"}
              `}
            >
              <Waves className="h-4 w-4" />
              <span>Explore This River</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          <div
            className={`absolute top-4 right-4 transition-all duration-500 ${isActive && !isMobile ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
          >
            <div className="bg-emerald-600/90 backdrop-blur-sm rounded-full p-2 animate-pulse">
              <ArrowRight className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
