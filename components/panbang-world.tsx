"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Shield, Users, Compass, Heart } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"
import { ChevronDown } from "lucide-react"

// Experiences data with multiple images - reduced to 2 images per experience
const experiences = [
  {
    id: "rafting",
    title: "River Rafting",
    images: ["/images/river-rafting1.jpeg", "/images/river-rafting3.jpeg"],
    description:
      "Navigate pristine waters through untouched landscapes, spotting wildlife along the riverbanks as you float through the heart of Royal Manas National Park.",
  },
  {
    id: "camping",
    title: "Luxury Camping",
    images: ["/images/camping1.jpeg", "/images/camping3.jpeg"],
    description:
      "Sleep under the stars in the heart of Royal Manas, where the sounds of the forest create nature's perfect lullaby and dawn brings new adventures.",
  },
  {
    id: "fishing",
    title: "River Fishing",
    images: ["/images/fishing-new1-updated.jpeg", "/images/fishing-new3.jpeg"],
    description:
      "Catch-and-release adventures with the legendary Golden Mahseer and other native species in crystal-clear waters that have remained unchanged for centuries.",
  },
  {
    id: "cultural",
    title: "Cultural Immersion",
    images: ["/images/cultural-tour.png", "/images/cultural-immersion2.png"],
    description:
      "Connect with local traditions and communities through authentic homestays, monastery visits, and participation in seasonal festivals and daily village life.",
  },
]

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

// Highlight Row Component
function HighlightRow({ experience }: { experience: (typeof experiences)[0] }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const imageIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const isMobile = useIsMobile()

  // Set up image rotation when expanded
  useEffect(() => {
    if (isExpanded) {
      imageIntervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % experience.images.length)
      }, 2000)
    } else {
      if (imageIntervalRef.current) {
        clearInterval(imageIntervalRef.current)
        setCurrentImageIndex(0) // Reset to first image when not expanded
      }
    }

    return () => {
      if (imageIntervalRef.current) {
        clearInterval(imageIntervalRef.current)
      }
    }
  }, [isExpanded, experience.images.length])

  return (
    <div
      className="relative overflow-hidden rounded-xl transition-all duration-700 ease-in-out group"
      onMouseEnter={() => !isMobile && setIsExpanded(true)}
      onMouseLeave={() => !isMobile && setIsExpanded(false)}
      onClick={() => isMobile && setIsExpanded(!isExpanded)}
      style={{
        height: isExpanded ? "280px" : "80px",
        cursor: "pointer",
      }}
    >
      {/* Background image with fade transition */}
      {experience.images.map((image, imgIndex) => (
        <div
          key={`${experience.id}-img-${imgIndex}`}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            opacity: isExpanded && currentImageIndex === imgIndex ? 1 : 0,
            zIndex: 0,
          }}
        >
          <Image
            src={image || "/placeholder.svg"}
            alt={experience.title}
            fill
            className="object-cover transition-transform duration-700 ease-out"
            style={{
              transform: isExpanded ? "scale(1.05)" : "scale(1)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>
      ))}

      {/* Static background (shown when not hovered) */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: isExpanded ? 0 : 1,
          zIndex: 0,
        }}
      >
        <Image src={experience.images[0] || "/placeholder.svg"} alt={experience.title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="p-6 text-white max-w-2xl">
          <h4 className="text-xl md:text-2xl font-semibold mb-2 flex items-center">{experience.title}</h4>
          <p
            className="text-earth-200 transition-all duration-500 overflow-hidden"
            style={{
              maxHeight: isExpanded ? "200px" : "0",
              opacity: isExpanded ? 1 : 0,
            }}
          >
            {experience.description}
          </p>
        </div>

        {/* Image indicator dots */}
        <div
          className="absolute bottom-4 left-6 flex space-x-2 transition-opacity duration-300"
          style={{ opacity: isExpanded ? 1 : 0 }}
        >
          {experience.images.map((_, imgIndex) => (
            <div
              key={`dot-${imgIndex}`}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                currentImageIndex === imgIndex ? "bg-white w-3" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
      {isMobile && (
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20">
          <ChevronDown
            className={`h-5 w-5 text-white transition-transform duration-300 ${isExpanded ? "rotate-180" : "rotate-0"}`}
          />
        </div>
      )}
    </div>
  )
}

export default function PanbangWorld() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const isMobile = useIsMobile()

  // Check if section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current)
      }
    }
  }, [])

  // Handle smooth scroll to booking section
  const handleBookingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const bookingSection = document.getElementById("booking")
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section ref={containerRef} className="relative overflow-hidden min-h-screen">
      {/* Fixed background to prevent whitespace */}
      <div className="fixed inset-0 bg-earth-900 -z-10"></div>

      {/* Main content with two distinct sections */}
      <div className="relative min-h-screen">
        {/* Top section with waterfall background */}
        <div className="relative min-h-[70vh]">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Image
              src="/images/panbang-background.jpeg"
              alt="Panbang landscape"
              fill
              className="object-cover brightness-[0.35]"
              priority
              sizes="100vw"
              quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-earth-900/80 via-earth-900/50 to-earth-900/80"></div>
          </div>

          {/* Content Container for top section */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 py-12 md:py-24 min-h-[70vh] flex flex-col justify-center">
            <div className="text-white space-y-8 md:space-y-12">
              {/* Main Headline with Bhutan flag decoration */}
              <div className="text-center mb-6 md:mb-12">
                <div className="flex flex-col items-center">
                  <BhutanFlagDecoration className="mb-4" />
                  <h2 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight px-4">
                    Panbang: A World Unlike Any Other
                  </h2>
                  <BhutanFlagDecoration className="mt-2" />
                </div>
              </div>

              {/* Poetic Introduction - mobile optimized */}
              <div className="max-w-3xl mx-auto text-center px-4">
                <p className="text-base md:text-2xl leading-relaxed text-earth-100 italic">
                  Where rivers converge and ancient forests whisper, Panbang stands as a gateway to Bhutan's wild
                  heart—a place where the Royal Manas National Park cradles some of Earth's rarest creatures in its
                  UNESCO-protected embrace.
                </p>
              </div>

              {/* Values Section - mobile optimized */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 max-w-5xl mx-auto px-4">
                <div className="bg-black/30 backdrop-blur-sm p-4 md:p-6 rounded-xl border border-white/10 transform transition-all duration-500 hover:scale-105">
                  <div className="bg-emerald-600/80 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3">Deeply Local</h3>
                  <p className="text-earth-200 text-sm md:text-base">
                    Founded and operated by Bhutanese guides with generations of knowledge, we share our home with
                    respect and authenticity.
                  </p>
                </div>

                <div className="bg-black/30 backdrop-blur-sm p-4 md:p-6 rounded-xl border border-white/10 transform transition-all duration-500 hover:scale-105">
                  <div className="bg-emerald-600/80 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3">Responsibly Wild</h3>
                  <p className="text-earth-200 text-sm md:text-base">
                    Our adventures tread lightly, leaving no trace while creating unforgettable experiences in Bhutan's
                    pristine wilderness.
                  </p>
                </div>

                <div className="bg-black/30 backdrop-blur-sm p-4 md:p-6 rounded-xl border border-white/10 transform transition-all duration-500 hover:scale-105">
                  <div className="bg-emerald-600/80 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3">Community Connected</h3>
                  <p className="text-earth-200 text-sm md:text-base">
                    Every journey with us supports local communities, strengthens traditional livelihoods, and
                    contributes to conservation initiatives throughout the region.
                  </p>
                </div>
              </div>

              {/* Khenda's Role - mobile optimized */}
              <div className="max-w-4xl mx-auto text-center mt-8 md:mt-12 px-4">
                <p className="text-sm md:text-xl leading-relaxed text-earth-100">
                  At Khenda Adventures, we don't just guide you through Panbang's natural wonders—we invite you into our
                  home, sharing generations of local knowledge and a deep commitment to preserving these pristine
                  environments for future explorers. Every adventure with us is crafted with care for both our guests
                  and the delicate ecosystems we traverse.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section with solid background */}
        <div className="relative bg-earth-900 py-8 md:py-16">
          {/* Adventure Highlights Section */}
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-6 md:mb-10">
              <div className="flex flex-col items-center">
                <BhutanFlagDecoration className="mb-4" />
                <h3 className="text-xl md:text-3xl font-semibold mb-2 text-white">Adventure Highlights</h3>
                <p className="text-earth-200 text-sm italic">
                  {isMobile ? "Tap to explore each highlight" : "Hover to explore each highlight"}
                </p>
              </div>
            </div>
            <div className="space-y-3">
              {experiences.map((exp) => (
                <HighlightRow key={exp.id} experience={exp} />
              ))}
            </div>

            {/* Call to Action - mobile optimized */}
            <div className="text-center mt-8 md:mt-16">
              <div className="bg-gradient-to-r from-emerald-900/50 to-emerald-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-emerald-600/30">
                <p className="text-xl md:text-3xl font-light italic mb-4 md:mb-6 text-white">
                  Ready for your Bhutanese adventure?
                </p>
                <p className="text-emerald-200 mb-6 md:mb-8 text-sm md:text-base">
                  Join us for an unforgettable journey through pristine wilderness
                </p>
                <div className="flex flex-col gap-4 justify-center items-center">
                  <a
                    href="#booking"
                    onClick={handleBookingClick}
                    className="inline-flex items-center px-6 md:px-8 py-3 md:py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg text-base md:text-lg font-medium w-full md:w-auto justify-center"
                  >
                    Book Your Adventure Now <Compass className="ml-3 h-5 md:h-6 w-5 md:w-6" />
                  </a>
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="inline-flex items-center px-4 md:px-6 py-2 md:py-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all duration-300 border border-white/30 text-sm md:text-base"
                  >
                    Explore More Adventures <ChevronDown className="ml-2 h-4 md:h-5 w-4 md:w-5 rotate-180" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
