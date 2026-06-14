"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"

// Images for the crossfade slideshow
const slideImages = [
  "/images/bhutan-waterfall-new.jpeg",
  "/images/waterfall-double.jpeg",
  "/images/bhutan-bridge.jpeg",
  "/images/our-experience1.jpeg",
  "/images/our-experience2.jpeg",
  "/images/our-experience4.jpeg",
  "/images/royal-manas.jpeg",
]

export default function PanbangHeart() {
  const [scrollPosition, setScrollPosition] = useState(0)
  const [sectionVisible, setSectionVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const [viewportHeight, setViewportHeight] = useState(0)

  // State for the crossfade slideshow
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const slideTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Update scroll position and check visibility
  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY)

      // Check if section is in view
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0
        setSectionVisible(isVisible)
      }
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

  // Improved slideshow effect with cleaner transitions
  useEffect(() => {
    if (!sectionVisible || isPaused) {
      if (slideTimerRef.current) {
        clearTimeout(slideTimerRef.current)
      }
      return
    }

    slideTimerRef.current = setTimeout(() => {
      setActiveImageIndex((prevIndex) => (prevIndex + 1) % slideImages.length)
    }, 5000)

    return () => {
      if (slideTimerRef.current) {
        clearTimeout(slideTimerRef.current)
      }
    }
  }, [sectionVisible, isPaused, activeImageIndex])

  // Simplified parallax effect calculation
  const calculateParallax = () => {
    if (!sectionRef.current) return { opacity: 1, transform: "translateY(0)" }

    const rect = sectionRef.current.getBoundingClientRect()
    const sectionTop = rect.top
    const viewportHeightSafe = viewportHeight || window.innerHeight

    // Calculate how far into the section we've scrolled (0 to 1)
    const scrollProgress = 1 - Math.max(0, Math.min(1, sectionTop / viewportHeightSafe))

    // Opacity increases as we scroll into the section
    const opacity = Math.min(1, scrollProgress * 2)

    // Parallax effect - background moves slower than scroll
    const parallaxOffset = sectionTop * 0.4

    return {
      opacity: Math.max(0, opacity),
      transform: `translateY(${parallaxOffset}px)`,
    }
  }

  const parallaxStyle = calculateParallax()

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden bg-earth-900">
      {/* Parallax Background */}
      <div className="absolute inset-0 z-0 transition-opacity duration-700" style={parallaxStyle}>
        <Image
          src="/images/panbang-aerial.jpeg"
          alt="Aerial view of Panbang"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-earth-900/80 via-earth-900/40 to-earth-900/80"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 md:py-24 min-h-screen flex flex-col justify-center">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className="text-earth-50">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 transition-all duration-700"
              style={{
                opacity: parallaxStyle.opacity,
                transform: `translateY(${(1 - parallaxStyle.opacity) * 50}px)`,
              }}
            >
              Into the Heart of Panbang
            </h2>
            <p
              className="text-xl md:text-2xl mb-8 text-earth-200 transition-all duration-700 delay-100"
              style={{
                opacity: parallaxStyle.opacity,
                transform: `translateY(${(1 - parallaxStyle.opacity) * 30}px)`,
              }}
            >
              Bhutan's best-kept river secret
            </p>
            <div
              className="prose prose-lg prose-invert max-w-none transition-all duration-700 delay-200"
              style={{
                opacity: parallaxStyle.opacity,
                transform: `translateY(${(1 - parallaxStyle.opacity) * 20}px)`,
              }}
            >
              <p className="text-earth-200 mb-6">
                Nestled between lush forests and pristine rivers, Panbang offers a glimpse into Bhutan's untouched
                wilderness. Here, the ancient rhythms of nature and tradition flow together like the converging rivers
                that give this region its unique character.
              </p>
              <p className="text-earth-200 mb-6">
                Our journeys take you beyond the typical tourist path, into remote valleys where the water runs clear
                and the forests teem with life. Every bend in the river reveals another breathtaking vista, another
                story waiting to be discovered.
              </p>
              <p className="text-earth-200">
                Just a short distance from the Indian border, Panbang serves as a perfect gateway for travelers from
                India seeking an accessible yet authentic Bhutanese experience. The region's proximity makes it an ideal
                destination for weekend adventures or extended journeys into Bhutan's heartland.
              </p>
            </div>
          </div>

          {/* Improved Crossfade Image Slideshow */}
          <div
            className="relative h-[70vh] md:h-[80vh] overflow-hidden rounded-xl shadow-2xl transition-all duration-700"
            style={{
              opacity: parallaxStyle.opacity,
              transform: `translateY(${(1 - parallaxStyle.opacity) * 70}px) scale(${0.9 + parallaxStyle.opacity * 0.1})`,
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {slideImages.map((image, index) => (
              <div
                key={`slide-${index}`}
                className={`absolute inset-0 transition-opacity duration-2000 ease-in-out ${
                  activeImageIndex === index ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`Panbang landscape ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            ))}

            {/* Subtle overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-earth-900/30 to-transparent z-20"></div>

            {/* Image indicators */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-30">
              {slideImages.map((_, index) => (
                <button
                  key={`indicator-${index}`}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeImageIndex === index ? "bg-white w-4" : "bg-white/50"
                  }`}
                  onClick={() => {
                    setActiveImageIndex(index)
                    setIsPaused(true)
                  }}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for longer transitions */}
      <style jsx global>{`
        .duration-2000 {
          transition-duration: 2000ms;
        }
      `}</style>
    </section>
  )
}
