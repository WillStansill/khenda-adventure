"use client"

import type React from "react"

import { ChevronDown, ArrowDown } from "lucide-react"

interface ScrollHintProps {
  opacity: number
  onClick: (e: React.MouseEvent) => void
}

export default function ScrollHint({ opacity, onClick }: ScrollHintProps) {
  return (
    <div
      className="absolute bottom-6 left-1/2 transform -translate-x-1/2 -translate-x-[50px] z-40 transition-all duration-300 cursor-pointer group"
      style={{ opacity }}
      onClick={onClick}
    >
      <div className="bg-emerald-600/90 backdrop-blur-sm text-white px-6 py-3 rounded-full flex items-center text-sm md:text-base shadow-lg border border-emerald-400/30 group-hover:bg-emerald-500 transition-all duration-300 group-hover:scale-105">
        <span className="font-medium">Learn Our Story</span>
        <div className="ml-3 flex flex-col items-center">
          <ArrowDown className="h-4 w-4 animate-bounce" />
          <ChevronDown className="h-3 w-3 -mt-1 animate-pulse" />
        </div>
      </div>
    </div>
  )
}
