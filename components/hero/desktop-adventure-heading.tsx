"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

interface DesktopAdventureHeadingProps {
  viewState: string
}

export default function DesktopAdventureHeading({ viewState }: DesktopAdventureHeadingProps) {
  // Force visibility on initial load with a direct approach
  const [isVisible, setIsVisible] = useState(false)
  const [hasInitialized, setHasInitialized] = useState(false)

  // Force visibility on component mount
  useEffect(() => {
    // Set a flag in localStorage to track if we've shown the heading
    const hasShownHeading = localStorage.getItem("hasShownHeading")

    // Short timeout to ensure DOM is ready
    const timer = setTimeout(() => {
      if (viewState === "overview") {
        setIsVisible(true)
        // Mark that we've shown the heading
        localStorage.setItem("hasShownHeading", "true")
      }
      setHasInitialized(true)
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  // Handle visibility changes based on viewState
  useEffect(() => {
    if (hasInitialized) {
      setIsVisible(viewState === "overview")
    }
  }, [viewState, hasInitialized])

  if (!isVisible) return null

  return (
    <div
      className="absolute top-8 left-1/2 transform -translate-x-1/2 z-30 hidden md:block"
      style={{
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.5s ease-in-out",
      }}
    >
      <div className="relative px-16 py-6 rounded-xl bg-gradient-to-r from-transparent via-black/40 to-transparent backdrop-blur-sm">
        {/* Bhutan flag on left */}
        <div className="absolute left-2 top-1/2 transform -translate-y-1/2 w-10 h-6">
          <Image src="/images/bhutan-flag.webp" alt="Bhutan Flag" width={40} height={24} className="object-contain" />
        </div>

        {/* Heading text */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white drop-shadow-lg mb-2">Choose Your Adventure</h1>
          <p className="text-white/90 text-sm max-w-md mx-auto">
            Discover the untamed rivers and sacred forests of Bhutan's hidden paradise
          </p>
        </div>

        {/* Bhutan flag on right */}
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 w-10 h-6">
          <Image src="/images/bhutan-flag.webp" alt="Bhutan Flag" width={40} height={24} className="object-contain" />
        </div>
      </div>
    </div>
  )
}
