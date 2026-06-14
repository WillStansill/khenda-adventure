"use client"

import { useState, useEffect } from "react"
import { ChevronUp, ChevronDown } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"

export default function ScrollNavigator() {
  const [scrollPosition, setScrollPosition] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(0)
  const [currentSection, setCurrentSection] = useState<"welcome" | "activities" | "about" | "other">("welcome")
  const [isVisible, setIsVisible] = useState(false)
  const isMobile = useIsMobile()

  // Update viewport height and scroll position
  useEffect(() => {
    const handleResize = () => {
      setViewportHeight(window.innerHeight)
    }

    const handleScroll = () => {
      setScrollPosition(window.scrollY)

      // Only show navigator after scrolling past the first section
      if (window.scrollY > window.innerHeight * 0.5) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }

      // Determine current section
      const welcomeThreshold = window.innerHeight * 0.3
      const activityThreshold = window.innerHeight * 0.8
      const aboutThreshold = window.innerHeight * 1.5

      if (window.scrollY < welcomeThreshold) {
        setCurrentSection("welcome")
      } else if (window.scrollY < activityThreshold) {
        setCurrentSection("activities")
      } else if (window.scrollY < aboutThreshold) {
        setCurrentSection("about")
      } else {
        setCurrentSection("other")
      }
    }

    // Initial values
    handleResize()
    handleScroll()

    window.addEventListener("resize", handleResize)
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Scroll to previous section
  const scrollToPrevious = () => {
    let targetPosition = 0

    switch (currentSection) {
      case "activities":
        targetPosition = 0 // Scroll to welcome
        break
      case "about":
        targetPosition = viewportHeight * 0.6 // Scroll to activities
        break
      case "other":
        // Find the about section
        const aboutSection = document.getElementById("about")
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: "smooth" })
          return
        }
        targetPosition = viewportHeight * 1.2 // Fallback
        break
    }

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    })
  }

  // Scroll to next section
  const scrollToNext = () => {
    let targetPosition = 0

    switch (currentSection) {
      case "welcome":
        targetPosition = viewportHeight * 0.6 // Scroll to activities
        break
      case "activities":
        // Find the about section
        const aboutSection = document.getElementById("about")
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: "smooth" })
          return
        }
        targetPosition = viewportHeight * 1.2 // Fallback
        break
      case "about":
      case "other":
        // Find the next section after about
        const nextSection = document.getElementById("testimonials") || document.getElementById("guides")
        if (nextSection) {
          nextSection.scrollIntoView({ behavior: "smooth" })
          return
        }
        // Scroll a bit further down as fallback
        targetPosition = scrollPosition + viewportHeight
        break
    }

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    })
  }

  // Don't render on mobile as it has its own navigation
  if (isMobile) return null

  return isVisible ? (
    <div className="fixed right-6 bottom-6 z-50 flex flex-col gap-2">
      <button
        onClick={scrollToPrevious}
        className="bg-earth-600 hover:bg-earth-700 text-white rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110"
        aria-label="Scroll to previous section"
      >
        <ChevronUp className="h-6 w-6" />
      </button>
      <button
        onClick={scrollToNext}
        className="bg-earth-600 hover:bg-earth-700 text-white rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="h-6 w-6" />
      </button>
    </div>
  ) : null
}
