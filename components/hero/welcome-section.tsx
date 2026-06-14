"use client"

import type React from "react"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown, Compass, Mountain, Fish } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"

interface WelcomeSectionProps {
  opacity: number
  onExploreClick: (e: React.MouseEvent) => void
  isFixed?: boolean
}

export default function WelcomeSection({ opacity, onExploreClick, isFixed = false }: WelcomeSectionProps) {
  const isMobile = useIsMobile()

  return (
    <div
      className={`${isMobile ? "h-screen" : "h-screen"} flex flex-col items-center justify-center ${isFixed ? "fixed top-0 left-0 z-30" : ""}`}
      style={{
        width: "100vw", // Always use full viewport width for proper mobile display
        opacity,
        pointerEvents: opacity > 0.1 ? "auto" : "none",
      }}
    >
      {/* Background image for welcome section */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/homepage.jpeg"
          alt="Khenda Adventures - Rafting in Bhutan"
          fill
          className="object-cover brightness-[0.45]"
          priority
        />
        {/* Deep forest → river gradient with a warm vignette for richness */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/70 via-emerald-900/40 to-slate-950/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)]" />
      </div>

      <div className={`text-center text-white ${isMobile ? "p-4 max-w-sm" : "p-6 max-w-3xl"} relative z-10`}>
        {/* Small eyebrow label for editorial feel */}
        <div className="inline-flex items-center gap-2 mb-4 md:mb-6">
          <span className="h-px w-6 md:w-8 bg-emerald-300/70" />
          <span className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold text-emerald-200">
            Panbang · Bhutan
          </span>
          <span className="h-px w-6 md:w-8 bg-emerald-300/70" />
        </div>

        <h1
          className={`font-serif ${isMobile ? "text-4xl" : "text-5xl md:text-7xl"} font-bold ${isMobile ? "mb-4" : "mb-5 md:mb-7"} leading-[1.05] tracking-tight`}
        >
          Wild rivers.<br />
          <span className="text-emerald-300">Royal Manas.</span>
        </h1>
        <p
          className={`${isMobile ? "text-sm" : "text-base md:text-xl"} ${isMobile ? "mb-6" : "mb-8 md:mb-10"} text-white/85 max-w-xl mx-auto leading-relaxed`}
        >
          Eco-tourism rafting journeys through the heart of Bhutan's oldest national park.
        </p>

        <div className="flex flex-col items-center gap-5">
          <Button
            size="lg"
            className={`group relative bg-emerald-600 hover:bg-emerald-500 text-white ${isMobile ? "text-sm px-7 py-5" : "text-base md:text-lg px-9 py-6"} rounded-full shadow-xl hover:shadow-emerald-500/30 transition-all duration-500 ease-out border border-emerald-400/40`}
            onClick={onExploreClick}
          >
            <Compass
              className={`${isMobile ? "mr-2 h-4 w-4" : "mr-2.5 h-5 w-5"} group-hover:rotate-[135deg] transition-transform duration-700 ease-out`}
            />
            {isMobile ? "Explore Adventures" : "Discover Your Adventure"}
            <ChevronDown className={`${isMobile ? "ml-2 h-4 w-4" : "ml-2.5 h-5 w-5"} group-hover:translate-y-0.5 transition-transform duration-300`} />
          </Button>

          <button
            onClick={(e) => {
              e.preventDefault()
              const el = document.getElementById("booking-form")
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
            }}
            className={`text-white/75 hover:text-white underline underline-offset-[6px] decoration-white/30 hover:decoration-white ${
              isMobile ? "text-xs" : "text-sm"
            } font-medium tracking-wide transition-colors`}
          >
            or book a date now →
          </button>
        </div>

        {/* Activity chips — real links into the adventures grid */}
        <div className={`flex justify-center items-center ${isMobile ? "gap-2 mt-8" : "gap-3 mt-12"} flex-wrap`}>
          {[
            { label: "Rafting", Icon: Mountain },
            { label: "Fishing", Icon: Fish },
            { label: "Camping", Icon: Mountain },
          ].map(({ label, Icon }) => (
            <a
              key={label}
              href="#adventures"
              onClick={(e) => {
                e.preventDefault()
                const el = document.getElementById("adventures")
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
              }}
              className={`inline-flex items-center gap-1.5 ${isMobile ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"} bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-emerald-300/60 rounded-full text-emerald-50 hover:text-white transition-all duration-300`}
            >
              <Icon className={`${isMobile ? "h-3.5 w-3.5" : "h-4 w-4"} text-emerald-300`} />
              <span className="font-medium">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
