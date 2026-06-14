"use client"

import { useState, useEffect } from "react"
import { ChevronDown, Compass } from "lucide-react"

interface MobileScrollIndicatorProps {
  isVisible: boolean
}

export default function MobileScrollIndicator({ isVisible }: MobileScrollIndicatorProps) {
  const [showIndicator, setShowIndicator] = useState(false)

  useEffect(() => {
    if (isVisible) {
      // Show indicator after 2 seconds to let user settle
      const timer = setTimeout(() => {
        setShowIndicator(true)
      }, 2000)

      return () => clearTimeout(timer)
    } else {
      setShowIndicator(false)
    }
  }, [isVisible])

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    })
  }

  if (!showIndicator) return null

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-30 md:hidden">
      <div className="flex flex-col items-center space-y-2 animate-[fadeInUp_1s_ease-out]">
        {/* Compass icon with gentle rotation */}
        <div className="relative">
          <Compass className="h-6 w-6 text-white/80 animate-[spin_8s_linear_infinite]" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-emerald-400/20 rounded-full animate-[pulse_3s_ease-in-out_infinite]"></div>
        </div>

        {/* Scroll text */}
        <div className="bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
          <p className="text-white/90 text-xs font-medium">More adventures below</p>
        </div>

        {/* Animated chevron */}
        <button
          onClick={handleScrollDown}
          className="bg-white/10 backdrop-blur-sm rounded-full p-2 animate-[bounce_2s_infinite] hover:bg-white/20 transition-colors duration-300"
        >
          <ChevronDown className="h-4 w-4 text-white/90" />
        </button>

        {/* Subtle progress dots */}
        <div className="flex space-x-1 mt-2">
          <div className="w-1.5 h-1.5 bg-white/60 rounded-full animate-[pulse_2s_ease-in-out_infinite]"></div>
          <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-[pulse_2s_ease-in-out_infinite_0.5s]"></div>
          <div className="w-1.5 h-1.5 bg-white/20 rounded-full animate-[pulse_2s_ease-in-out_infinite_1s]"></div>
        </div>
      </div>
    </div>
  )
}
