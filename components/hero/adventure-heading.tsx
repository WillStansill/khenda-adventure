"use client"

import Image from "next/image"

interface AdventureHeadingProps {
  opacity: number
  isMobile: boolean
}

export default function AdventureHeading({ opacity, isMobile }: AdventureHeadingProps) {
  return (
    <div
      className={`absolute top-0 left-0 right-0 z-30 flex justify-center transition-opacity duration-300`}
      style={{
        opacity: Math.max(0.8, opacity), // Ensure minimum opacity of 0.8
        marginTop: isMobile ? "0" : "16px",
      }}
    >
      {isMobile ? (
        // Mobile header
        <div className="w-full bg-gradient-to-b from-black/70 to-transparent py-3 pt-8">
          <div className="flex items-center justify-center">
            <div className="relative h-6 w-8 mr-2">
              <Image src="/images/bhutan-flag.webp" alt="Bhutan Flag" fill className="object-cover rounded-sm" />
            </div>
            <h2 className="text-xl font-bold text-white drop-shadow-lg">Choose Your Adventure</h2>
            <div className="relative h-6 w-8 ml-2">
              <Image src="/images/bhutan-flag.webp" alt="Bhutan Flag" fill className="object-cover rounded-sm" />
            </div>
          </div>
        </div>
      ) : (
        // Desktop header
        <div className="inline-flex items-center px-6 md:px-10 py-3 md:py-5 relative max-w-2xl mx-auto">
          <div className="absolute inset-0 rounded-xl bg-black/30 backdrop-blur-sm"></div>
          <div className="absolute inset-0 rounded-xl border border-white/10"></div>

          <div className="flex items-center relative z-10">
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

            <div className="relative h-8 w-12 md:h-10 md:w-16 ml-2 md:ml-4">
              <Image src="/images/bhutan-flag.webp" alt="Bhutan Flag" fill className="object-cover rounded-sm" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
