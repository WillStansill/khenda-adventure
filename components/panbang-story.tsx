"use client"

import { useState, useEffect, useRef } from "react"
import { Leaf, Recycle, Users, Droplets } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"

// Bhutan flag decoration component
const BhutanFlagDecoration = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
      <div className="w-12 h-[3px] bg-gradient-to-r from-amber-500 via-emerald-600 to-amber-500"></div>
      <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
    </div>
  )
}

export default function PanbangStory() {
  const [scrollPosition, setScrollPosition] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const isMobile = useIsMobile()

  // Update scroll position and viewport height
  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY)
    }

    const handleResize = () => {
      setViewportHeight(window.innerHeight)
    }

    // Initial values
    handleResize()
    handleScroll()

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  // Calculate fade-out effect based on scroll position
  const calculateFadeOut = () => {
    if (!sectionRef.current) return { opacity: 1, transform: "translateY(0)" }

    const rect = sectionRef.current.getBoundingClientRect()
    const sectionBottom = rect.bottom

    // Start fading out when the bottom of the section is 80% up the viewport
    const fadeOutStart = viewportHeight * 0.2
    const fadeOutEnd = -viewportHeight * 0.3

    if (sectionBottom < fadeOutEnd) {
      // Completely faded out
      return { opacity: 0, transform: "translateY(-100px)" }
    } else if (sectionBottom < fadeOutStart) {
      // Fading out
      const fadeProgress = (sectionBottom - fadeOutEnd) / (fadeOutStart - fadeOutEnd)
      return {
        opacity: Math.max(0, fadeProgress),
        transform: `translateY(${-100 * (1 - fadeProgress)}px)`,
      }
    } else {
      // Fully visible
      return { opacity: 1, transform: "translateY(0)" }
    }
  }

  const fadeStyle = calculateFadeOut()

  return (
    <section
      ref={sectionRef}
      id="heritage"
      className="scroll-mt-16 py-12 md:py-20 px-4 md:px-8 relative transition-all duration-500 bg-gradient-to-b from-earth-100 via-amber-50/50 to-moss-50/60 overflow-hidden"
      style={fadeStyle}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-8">
          <BhutanFlagDecoration className="mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold text-earth-800 mb-2 text-center">Our Heritage & Commitment</h2>
          <BhutanFlagDecoration className="mt-2" />
        </div>

        <div className={`grid ${isMobile ? "grid-cols-1 gap-8" : "md:grid-cols-2 gap-6"} items-start`}>
          {/* Left column - Panbang Story */}
          <div className="bg-earth-50 p-4 md:p-8 rounded-xl shadow-md border border-earth-200 h-full">
            <h3 className="text-xl md:text-2xl font-semibold text-moss-700 mb-3 md:mb-4">How Panbang Got Its Name</h3>

            <div className={`prose text-earth-800 max-w-none ${isMobile ? "text-sm" : "text-sm md:text-base"}`}>
              <p className="mb-4">
                The story of Panbang is deeply tied to the rivers that shape it. The name comes from two words:
              </p>

              <div className="flex items-start gap-3 mb-3">
                <div className="bg-moss-100 text-moss-700 rounded-full p-1 mt-1">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M20 6L9 17L4 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <strong className="text-moss-700">Pan</strong> – the handcrafted bamboo boats once used to cross the
                  Drangme River.
                </div>
              </div>

              <div className="flex items-start gap-3 mb-4">
                <div className="bg-moss-100 text-moss-700 rounded-full p-1 mt-1">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M20 6L9 17L4 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <strong className="text-moss-700">Bang</strong> – the launching point for these boats.
                </div>
              </div>

              <p className="mb-4">These boats helped locals transport goods, travel, and connect remote communities.</p>

              <p>
                Today, Panbang has transformed into an ecotourism hub, where Khenda Adventures continues this
                river-based legacy through sustainable rafting.
              </p>
            </div>
          </div>

          {/* Right column - Sustainability Timeline */}
          <div className="space-y-4 md:space-y-5">
            <h3 className="text-xl md:text-2xl font-semibold text-moss-700 mb-4 md:mb-5">
              Our Sustainability Commitment
            </h3>

            <div className="relative pl-8 pb-6 border-l-2 border-moss-200">
              <div className="absolute left-[-14px] top-0 bg-moss-600 rounded-full p-2">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <h4 className="text-lg font-medium text-moss-700 mb-2">River Preservation</h4>
              <p className={`text-earth-800 ${isMobile ? "text-sm" : ""}`}>
                We actively monitor water quality and participate in regular river cleanups. Our "Leave No Trace" policy
                ensures we protect the pristine waters that are central to Bhutan's ecosystem.
              </p>
            </div>

            <div className="relative pl-8 pb-6 border-l-2 border-moss-200">
              <div className="absolute left-[-14px] top-0 bg-moss-600 rounded-full p-2">
                <Users className="h-5 w-5 text-white" />
              </div>
              <h4 className="text-lg font-medium text-moss-700 mb-2">Local Employment</h4>
              <p className={`text-earth-800 ${isMobile ? "text-sm" : ""}`}>
                100% of our guides are Bhutanese locals, many from Panbang itself. We provide fair wages, professional
                training, and career advancement opportunities within the ecotourism sector.
              </p>
            </div>

            <div className="relative pl-8 pb-6 border-l-2 border-moss-200">
              <div className="absolute left-[-14px] top-0 bg-moss-600 rounded-full p-2">
                <Recycle className="h-5 w-5 text-white" />
              </div>
              <h4 className="text-lg font-medium text-moss-700 mb-2">Low-Impact Tourism</h4>
              <p className={`text-earth-800 ${isMobile ? "text-sm" : ""}`}>
                Our operations use minimal resources and generate minimal waste. We've eliminated single-use plastics
                and source food locally to reduce our carbon footprint.
              </p>
            </div>

            <div className="relative pl-8">
              <div className="absolute left-[-14px] top-0 bg-moss-600 rounded-full p-2">
                <Droplets className="h-5 w-5 text-white" />
              </div>
              <h4 className="text-lg font-medium text-moss-700 mb-2">Community Support</h4>
              <p className={`text-earth-800 ${isMobile ? "text-sm" : ""}`}>
                We actively contribute to local conservation initiatives and community development projects, including
                river protection and education programs. Our business model is designed to ensure that tourism benefits
                the communities who call Panbang home.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
