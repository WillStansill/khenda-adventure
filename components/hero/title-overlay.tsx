"use client"

import type React from "react"

import Image from "next/image"
import { ChevronDown } from "lucide-react"

interface TitleOverlayProps {
  opacity: number
  showLearnButton: boolean
  onLearnClick: (e: React.MouseEvent) => void
  isMobile: boolean
  viewState: string
}

export default function TitleOverlay({
  opacity,
  showLearnButton,
  onLearnClick,
  isMobile,
  viewState,
}: TitleOverlayProps) {
  // Only show header on mobile when in overview mode
  const shouldShowHeaderOnMobile = isMobile ? viewState === "overview" : true

  // Only show the title when in overview mode
  const shouldShowTitle = viewState === "overview"

  return (
    <>
      {isMobile
        ? // Mobile header style - only visible when in overview
          shouldShowHeaderOnMobile && (
            <div
              className="absolute top-0 left-0 right-0 z-30 bg-gradient-to-b from-black/70 to-transparent py-3 pt-8"
              style={{ opacity }}
            >
              <div className="flex items-center justify-center">
                {/* Bhutan flag on the left */}
                <div className="relative h-6 w-8 mr-2">
                  <Image src="/images/bhutan-flag.webp" alt="Bhutan Flag" fill className="object-cover rounded-sm" />
                </div>

                <h2 className="text-xl font-bold text-white drop-shadow-lg">Choose Your Adventure</h2>

                {/* Bhutan flag on the right */}
                <div className="relative h-6 w-8 ml-2">
                  <Image src="/images/bhutan-flag.webp" alt="Bhutan Flag" fill className="object-cover rounded-sm" />
                </div>
              </div>
            </div>
          )
        : // Desktop style - HIDE the heading completely
          false &&
          shouldShowTitle && (
            <div
              className="absolute top-0 left-0 right-0 z-30 flex justify-center"
              style={{ opacity, marginTop: "16px" }}
            >
              <div className="inline-flex items-center px-6 md:px-10 py-3 md:py-5 relative max-w-2xl mx-auto">
                {/* More transparent center with gradient to transparent edges */}
                <div className="absolute inset-0 rounded-xl bg-black/20"></div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-black/30 to-transparent"></div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-transparent via-black/30 to-transparent"></div>

                {/* Very subtle radial gradient for center focus */}
                <div className="absolute inset-0 rounded-xl bg-ultra-faded-radial"></div>

                {/* Blurred backdrop with lower opacity */}
                <div className="absolute inset-0 backdrop-blur-sm rounded-xl opacity-40"></div>

                {/* Almost invisible gradient border */}
                <div className="absolute inset-0 rounded-xl border border-white/5 bg-gradient-to-br from-white/5 via-white/3 to-transparent"></div>

                {/* Content */}
                <div className="flex items-center relative z-10">
                  {/* Bhutan flag on the left */}
                  <div className="relative h-8 w-12 md:h-10 md:w-16 mr-2 md:mr-4">
                    <Image src="/images/bhutan-flag.webp" alt="Bhutan Flag" fill className="object-cover rounded-sm" />
                  </div>

                  <div>
                    <h2 className="text-xl md:text-3xl font-bold text-white mb-0 md:mb-1 drop-shadow-lg">
                      Choose Your Adventure
                    </h2>
                    <p className="text-xs md:text-base text-white italic max-w-xl mx-auto">
                      Each adventure offers a unique path through Bhutan's wild heart — discover your journey.
                    </p>
                  </div>

                  {/* Bhutan flag on the right */}
                  <div className="relative h-8 w-12 md:h-10 md:w-16 ml-2 md:ml-4">
                    <Image src="/images/bhutan-flag.webp" alt="Bhutan Flag" fill className="object-cover rounded-sm" />
                  </div>
                </div>
              </div>
            </div>
          )}

      {/* CTA Button - Learn Our Story */}
      {showLearnButton && (
        <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 transition-all duration-500 animate-fadeIn">
          <div
            className="bg-black/40 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center text-sm md:text-base cursor-pointer hover:bg-black/50"
            onClick={onLearnClick}
          >
            <span>Scroll down to learn our story</span>
            <ChevronDown className="ml-2 h-4 w-4 md:h-5 md:w-5 animate-bounce" />
          </div>
        </div>
      )}
    </>
  )
}
