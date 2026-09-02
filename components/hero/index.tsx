"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ChevronDown, Mountain, Shield, Leaf, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { imageUrl } from "@/sanity/image"
import type { SiteSettings } from "@/sanity/queries"

type Props = {
  settings?: SiteSettings | null
}

export default function HeroSection({ settings }: Props) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  // Everything below is editable in the Website Editor → "Home page top" tab.
  const headline = settings?.heroHeadline?.trim() || "Wild rivers."
  const accent = settings?.heroHeadlineAccent?.trim() || "Royal Manas."
  const subheadline =
    settings?.heroSubheadline?.trim() ||
    "Locally-led rafting, fishing, and wilderness camping inside Bhutan's oldest national park. Internationally certified guides."
  const ctaLabel = settings?.heroCtaLabel?.trim() || "Explore Adventures"
  const bgSrc = imageUrl(settings?.heroImage, "/images/homepage.jpeg", { width: 2000, height: 1250 })

  return (
    <section
      data-hero
      id="trips"
      className="relative min-h-[100svh] w-full overflow-hidden"
    >
      {/* Background photograph */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgSrc}
          alt="Rafting through Royal Manas National Park, Bhutan"
          fill
          priority
          className="object-cover scale-105"
          sizes="100vw"
        />
        {/* Editorial gradient — deep emerald top + river-dark bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/55 via-emerald-900/30 to-slate-950/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.45)_100%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-[100svh]">
        {/* Spacer for the fixed top nav */}
        <div className="h-20 md:h-24" />

        <div className="flex-1 flex items-center justify-center px-5 md:px-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3 mb-5 md:mb-7 animate-fade-in">
              <span className="h-px w-8 md:w-10 bg-emerald-300/80" />
              <span className="uppercase tracking-[0.32em] text-[10px] md:text-xs font-semibold text-emerald-200/95">
                Panbang · Bhutan
              </span>
              <span className="h-px w-8 md:w-10 bg-emerald-300/80" />
            </div>

            {/* Headline */}
            <h1
              className="font-serif text-[2.4rem] sm:text-5xl md:text-7xl font-bold leading-[1.04] tracking-tight mb-4 md:mb-6 animate-fade-in-up"
              style={{ animationDelay: "120ms", textShadow: "0 3px 24px rgba(0,0,0,0.45)" }}
            >
              {headline}
              {accent && (
                <>
                  <br />
                  <span className="text-emerald-300">{accent}</span>
                </>
              )}
            </h1>

            {/* Subhead */}
            <p
              className="text-base md:text-xl text-white max-w-xl mx-auto leading-relaxed mb-8 md:mb-10 animate-fade-in-up"
              style={{
                animationDelay: "240ms",
                textShadow: "0 2px 18px rgba(0,0,0,0.55), 0 1px 4px rgba(0,0,0,0.5)",
              }}
            >
              {subheadline}
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 animate-fade-in-up"
              style={{ animationDelay: "360ms" }}
            >
              <Button
                size="lg"
                onClick={() => scrollTo("adventures")}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm md:text-base px-7 md:px-9 py-5 md:py-6 rounded-full shadow-xl shadow-emerald-950/40 hover:shadow-emerald-500/30 transition-all duration-500 border border-emerald-400/40 w-full sm:w-auto"
              >
                {ctaLabel}
                <ChevronDown className="ml-2 h-4 w-4 md:h-5 md:w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollTo("booking-form")}
                className="bg-white/10 hover:bg-white/20 text-white border-white/30 hover:border-white text-sm md:text-base px-7 md:px-9 py-5 md:py-6 rounded-full backdrop-blur-sm transition-all duration-500 w-full sm:w-auto"
              >
                Book a Date
              </Button>
            </div>

            {/* Trust pills */}
            <div
              className="mt-12 md:mt-16 flex flex-wrap justify-center gap-2 md:gap-3 animate-fade-in-up"
              style={{ animationDelay: "520ms" }}
            >
              {[
                { Icon: Shield, label: "Certified Guides" },
                { Icon: Mountain, label: "Royal Manas Access" },
                { Icon: Leaf, label: "Eco-Tourism" },
                { Icon: Star, label: "Locally Owned" },
              ].map(({ Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full text-[11px] md:text-sm text-emerald-50"
                >
                  <Icon className="h-3 w-3 md:h-4 md:w-4 text-emerald-300" />
                  <span className="font-medium tracking-wide">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <button
          onClick={() => scrollTo("trust-band")}
          aria-label="Scroll down"
          className={`relative z-10 mx-auto mb-6 md:mb-8 flex flex-col items-center gap-2 text-white/70 hover:text-white transition-all duration-500 ${
            scrolled ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium">
            Scroll
          </span>
          <span className="block w-px h-8 md:h-10 bg-gradient-to-b from-white/0 via-white/60 to-white/0 animate-pulse" />
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </button>
      </div>
    </section>
  )
}
