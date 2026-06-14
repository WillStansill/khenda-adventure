"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { ChevronDown, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"

const rivers = [
  {
    id: "manas-river",
    name: "Royal Manas River",
    images: [
      "https://scontent-atl3-2.xx.fbcdn.net/v/t39.30808-6/489784275_1094667709363985_5516106867119441403_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=05HEpYqxrAYQ7kNvwGynOK-&_nc_oc=AdktNDteRtVKQPeYFXO8VsqT_VbXh-9eBM-y5i5IQTyuTz_sCOO0-3V29Ryla4VXAR8&_nc_zt=23&_nc_ht=scontent-atl3-2.xx&_nc_gid=WPBWBTGQY_Ggn4oeQNafkA&oh=00_AfL2UzR9PP_Q5sRxAJ5-n-3koRlNXpY-N2fMm7PKkZmYEA&oe=68282980",
      "/images/our-experience1.jpeg",
      "/images/our-experience3.jpeg",
    ],
    class: "Class II–III",
    duration: "Half-day to Full-day",
    description: "The most beginner-friendly rafting experience in Bhutan, perfect for families and wildlife lovers.",
    details:
      "🌿 Royal Manas River\nBeginner-Friendly | Class II–III\n\nThe Manas River flows through the lush Royal Manas National Park and offers Bhutan's most beginner-friendly rafting experience.\n\nPerfect for: Families, wildlife lovers, and those seeking a relaxed journey\n\nRapids: Gentle Class II–III, with smooth stretches for soaking in the scenery\n\nHighlights: Traditional villages, suspension bridges, dense jungle, and rare bird sightings\n\nWhether you float for half a day or join a full expedition, the Manas is all about beauty, culture, and calm adventure. Expect peaceful waters, quiet eddies for fishing, and the chance to deeply connect with Bhutan's wilderness — no intense rapids required.",
    highlights: [
      "Best season: Oct–Feb",
      "Wildlife spotting",
      "Traditional villages",
      "Fishing opportunities",
      "Pristine jungle scenery",
    ],
    mapEmbed:
      '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3559.415251539946!2d90.97153107522237!3d26.858544976679518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjbCsDUxJzMwLjgiTiA5MMKwNTgnMjYuOCJF!5e0!3m2!1sen!2sus!4v1746556294106!5m2!1sen!2sus" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
  },
  {
    id: "drangme-chhu",
    name: "Drangme Chhu River",
    images: ["/images/drangme-chhu-river.png"],
    class: "Class III+ to IV",
    duration: "2–3 day expeditions",
    description:
      "Bhutan's longest and most varied river, offering an adventurous yet manageable whitewater experience.",
    details:
      "🌄 Drangme Chhu River\nExpedition River | Class III+–IV\n\nBhutan's longest and most varied river, the Drangme Chhu, is a dream for adventurous paddlers.\n\nIdeal for: Strong intermediates and experienced paddlers\n\nRapids: Adventurous yet manageable Class III+–IV\n\nLength: Over 60 km of continuous river\n\nWhat makes the Drangme special is its blend of remote terrain and nonstop action. You'll paddle through wide valleys, forested gorges, and cascading wave trains, linking east Bhutan to the lowland forests — with long, scenic days and cultural glimpses throughout. This is the kind of deep-immersion adventure you'll never forget.",
    highlights: [
      "Best season: Nov–Jan",
      "Wave trains & rapids",
      "Remote wilderness",
      "Forested gorges",
      "Cultural encounters",
    ],
    mapEmbed:
      '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56845.731664559244!2d91.29154765!3d27.0662226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375bfbf8ed68311f%3A0xc292b666caafe54b!2sDrangme%20Chhu%20River!5e0!3m2!1sen!2sus!4v1745339147166!5m2!1sen!2sus" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
  },
  {
    id: "mangde-chhu",
    name: "Mangde Chhu River",
    images: ["/images/mangde-chhu-waterfall.png"],
    class: "Class IV–IV+",
    duration: "1-3 days",
    description: "Bhutan's most technical and adrenaline-packed whitewater for skilled paddlers seeking a challenge.",
    details:
      "⚡ Mangde Chhu River\nTechnical + High-Adrenaline | Class IV–IV+\n\nFor paddlers craving Bhutan's most technical whitewater, the Mangde Chhu is unmatched.\n\nBest for: Expert paddlers seeking adrenaline\n\nRapids: Thrilling Class IV–IV+, including the legendary Ema Datshi Canyon\n\nRoutes: From short 6 km warm-ups to 29 km multi-day missions\n\nThe Mangde is a wild and raw playground — big boofs, tight lines, cinematic gorges, and adrenaline in every corner. While logistics and access are challenging, the reward is a high-adventure trip deep into one of Bhutan's most powerful landscapes. Not for the faint of heart, but unforgettable for the bold.",
    highlights: [
      "Best seasons: Spring & Fall",
      "Ema Datshi Canyon",
      "Granite gorges",
      "Technical line choices",
      "Pristine wilderness",
    ],
    mapEmbed:
      '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d453473.76589774387!2d90.63991265!3d27.383091250000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3759316b33128e45%3A0xf7dfac779f8a7eb2!2sMangde%20Chhu%20River!5e0!3m2!1sen!2sus!4v1745339042470!5m2!1sen!2sus" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
  },
]

export default function HeroSection() {
  const [activeRiver, setActiveRiver] = useState<string | null>(null)
  const [selectedRiver, setSelectedRiver] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [scrollPosition, setScrollPosition] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(0)
  const heroSectionRef = useRef<HTMLDivElement>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [autoplayPaused, setAutoplayPaused] = useState(false)
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null)
  const [welcomeOpacity, setWelcomeOpacity] = useState(1)
  const [titleVisible, setTitleVisible] = useState(false)
  const [titleOpacity, setTitleOpacity] = useState(0)
  const titleTimerRef = useRef<NodeJS.Timeout | null>(null)
  const [showLearnButton, setShowLearnButton] = useState(false)
  const [riverSectionOpacity, setRiverSectionOpacity] = useState(1)
  const [riverSectionClickable, setRiverSectionClickable] = useState(true)
  const [hasShownTitle, setHasShownTitle] = useState(false)
  const [initialLoadComplete, setInitialLoadComplete] = useState(false)
  const isMobile = useIsMobile()
  const [isScrolling, setIsScrolling] = useState(false)
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [currentSection, setCurrentSection] = useState<"welcome" | "rivers" | "about">("welcome")

  // State for expanded river cards on mobile
  const [expandedRiver, setExpandedRiver] = useState<string | null>(null)

  // State for scroll hint popup - only show in hero section, not welcome section
  const [showScrollHint, setShowScrollHint] = useState(false)
  const [scrollHintOpacity, setScrollHintOpacity] = useState(0)
  const [isInHeroSection, setIsInHeroSection] = useState(false)

  // Function to check if Mangde Chhu is expanded
  const isMangdeExpanded = () => {
    return expandedRiver === "mangde-chhu"
  }

  // Update viewport height and ensure proper initial position
  useEffect(() => {
    const handleResize = () => {
      setViewportHeight(window.innerHeight)
    }

    // Initial value
    handleResize()
    window.addEventListener("resize", handleResize)

    // Fix initial scroll position for mobile
    if (isMobile && !initialLoadComplete) {
      window.scrollTo(0, 0)
      setInitialLoadComplete(true)
    }

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [isMobile, initialLoadComplete])

  // Show scroll hint after 6 seconds on mobile, but only when in hero section
  useEffect(() => {
    if (isMobile && isInHeroSection) {
      const timer = setTimeout(() => {
        setShowScrollHint(true)

        // Fade in the hint
        let opacity = 0
        const fadeInterval = setInterval(() => {
          opacity += 0.05
          if (opacity >= 1) {
            opacity = 1
            clearInterval(fadeInterval)
          }
          setScrollHintOpacity(opacity)
        }, 50)
      }, 3000)

      return () => {
        clearTimeout(timer)
      }
    }
  }, [isMobile, isInHeroSection])

  // Implement snap scrolling behavior
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPosition = window.scrollY
      setScrollPosition(currentScrollPosition)

      // Set scrolling state to prevent multiple snap actions
      if (!isScrolling) {
        setIsScrolling(true)

        // Clear any existing timeout
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current)
        }

        // Set a timeout to detect when scrolling stops
        scrollTimeoutRef.current = setTimeout(() => {
          setIsScrolling(false)

          // Determine which section to snap to based on scroll position
          const welcomeThreshold = viewportHeight * 0.3
          const riverThreshold = viewportHeight * 0.8
          const aboutThreshold = viewportHeight * 1.5

          if (currentScrollPosition < welcomeThreshold) {
            // Snap to welcome section
            if (currentSection !== "welcome") {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
              setCurrentSection("welcome")
            }
          } else if (currentScrollPosition < riverThreshold) {
            // Snap to rivers section
            if (currentSection !== "rivers") {
              window.scrollTo({
                top: viewportHeight * 0.6,
                behavior: "smooth",
              })
              setCurrentSection("rivers")
            }
          } else if (currentScrollPosition < aboutThreshold) {
            // Snap to about section
            if (currentSection !== "about") {
              const aboutSection = document.getElementById("about")
              if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: "smooth" })
                setCurrentSection("about")
              }
            }
          }
        }, 150) // Short timeout to detect end of scroll
      }

      // Determine if we're in the hero section (after welcome fades out but before river section fades out)
      const inHeroSection = welcomeOpacity < 0.1 && riverSectionOpacity > 0.8
      setIsInHeroSection(inHeroSection)

      // Hide scroll hint when scrolling away from hero section
      if (showScrollHint && (!inHeroSection || currentScrollPosition > viewportHeight * 1.2)) {
        setScrollHintOpacity(0)
        setTimeout(() => {
          setShowScrollHint(false)
        }, 300)
      }

      // Calculate welcome section opacity based on scroll position
      const welcomeFadeOutThreshold = viewportHeight * 0.5
      const welcomeOpacityValue = Math.max(0, 1 - currentScrollPosition / welcomeFadeOutThreshold)
      setWelcomeOpacity(welcomeOpacityValue)

      // Show title when welcome is 60% gone (40% opacity) and hasn't been shown before
      if (
        welcomeOpacityValue < 0.4 &&
        !titleVisible &&
        titleOpacity === 0 &&
        !hasShownTitle &&
        !window.location.hash.includes("booking")
      ) {
        setTitleVisible(true)

        // Animate title opacity
        const fadeInDuration = 500
        const fadeInterval = 20
        const fadeStep = fadeInterval / fadeInDuration
        let opacity = 0

        const fadeInInterval = setInterval(() => {
          opacity += fadeStep
          if (opacity >= 1) {
            opacity = 1
            clearInterval(fadeInInterval)
          }
          setTitleOpacity(opacity)
        }, fadeInterval)

        // Show Learn Our Story button after a short delay (only on desktop)
        if (!isMobile) {
          setTimeout(() => {
            setShowLearnButton(true)
          }, 1000)
        }
      }

      // If user scrolls back up to welcome section, reset states
      if (welcomeOpacityValue > 0.9) {
        setTitleVisible(false)
        setTitleOpacity(0)
        setShowLearnButton(false)
        setHasShownTitle(false) // Reset the flag when scrolling back to top

        // Clear any existing timers
        if (titleTimerRef.current) {
          clearTimeout(titleTimerRef.current)
          titleTimerRef.current = null
        }
      }

      // Calculate river section fade out for continued scrolling
      const riverFadeStartPoint = viewportHeight * 1.0
      const riverFadeEndPoint = viewportHeight * 1.5

      if (currentScrollPosition > riverFadeStartPoint) {
        const fadeProgress = Math.min(
          1,
          (currentScrollPosition - riverFadeStartPoint) / (riverFadeEndPoint - riverFadeStartPoint),
        )
        setRiverSectionOpacity(1 - fadeProgress)

        // Disable clickability when opacity drops below 0.6 (60%)
        if (1 - fadeProgress < 0.6) {
          setRiverSectionClickable(false)
        } else {
          setRiverSectionClickable(true)
        }
      } else {
        setRiverSectionOpacity(1)
        setRiverSectionClickable(true)
      }

      // Calculate title opacity based on scroll position
      // For mobile, keep title visible as long as river section is visible
      if (!isMobile) {
        const titleFadeOutThreshold = viewportHeight * 0.8
        if (currentScrollPosition > viewportHeight * 0.6) {
          const titleOpacityValue = Math.max(
            0,
            1 - (currentScrollPosition - viewportHeight * 0.6) / (titleFadeOutThreshold - viewportHeight * 0.6),
          )
          setTitleOpacity(titleOpacityValue)

          // Hide title completely when opacity is 0
          if (titleOpacityValue === 0) {
            setTitleVisible(false)
          }
        } else if (titleVisible) {
          setTitleOpacity(1)
        }
      } else {
        // On mobile, keep title visible as long as river section is visible
        if (riverSectionOpacity > 0.1) {
          setTitleVisible(true)
          setTitleOpacity(Math.min(1, riverSectionOpacity * 1.5)) // Fade with river section but stay visible longer
        } else {
          setTitleVisible(false)
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [
    viewportHeight,
    titleVisible,
    titleOpacity,
    showLearnButton,
    hasShownTitle,
    isMobile,
    showScrollHint,
    welcomeOpacity,
    riverSectionOpacity,
    isScrolling,
    currentSection,
  ])

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (titleTimerRef.current) {
        clearTimeout(titleTimerRef.current)
      }
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current)
      }
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [])

  // Handle river card click based on mobile or desktop
  const handleRiverClick = (riverId: string, isArrowClick = false) => {
    if (!riverSectionClickable) return

    if (isMobile) {
      // If it's an arrow click, just toggle the expanded state
      if (isArrowClick) {
        setExpandedRiver(expandedRiver === riverId ? null : riverId)
        return
      }

      // If the river is already expanded and it's not an arrow click, open the modal
      if (expandedRiver === riverId) {
        setSelectedRiver(riverId)
        setCurrentImageIndex(0)
        setIsModalOpen(true)
        setAutoplayPaused(false)
      } else {
        // If not expanded, expand it
        setExpandedRiver(riverId)
      }
    } else {
      // On desktop, directly open the modal
      setSelectedRiver(riverId)
      setCurrentImageIndex(0)
      setIsModalOpen(true)
      setAutoplayPaused(false)
    }
  }

  const getSelectedRiver = () => {
    return rivers.find((river) => river.id === selectedRiver)
  }

  // Handle image carousel autoplay - disabled for now as per user request
  useEffect(() => {
    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current)
      }
    }
  }, [])

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setAutoplayPaused(true)
    const selectedRiverData = getSelectedRiver()
    if (!selectedRiverData) return

    setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? selectedRiverData.images.length - 1 : prevIndex - 1))
  }

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setAutoplayPaused(true)
    const selectedRiverData = getSelectedRiver()
    if (!selectedRiverData) return

    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % selectedRiverData.images.length)
  }

  // Scroll to rivers section
  const scrollToRivers = (e: React.MouseEvent) => {
    e.preventDefault()

    // Scroll to a position where the welcome section is gone and rivers are visible
    window.scrollTo({
      top: viewportHeight * 0.6,
      behavior: "smooth",
    })

    setCurrentSection("rivers")
  }

  // Smooth scroll function for the "Learn Our Story" button
  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault()

    // Find the about section and scroll to it
    const aboutSection = document.getElementById("about")
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" })
      setCurrentSection("about")
    }
  }

  // Scroll to booking section
  const scrollToBooking = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsModalOpen(false)

    // Small delay to ensure modal closes first
    setTimeout(() => {
      const bookingSection = document.getElementById("booking")
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" })

        // Set a flag to prevent the title from showing
        setHasShownTitle(true)
        setTitleVisible(false)
        setTitleOpacity(0)
      }
    }, 100)
  }

  // Check if any river is expanded on mobile
  const isAnyRiverExpanded = expandedRiver !== null

  // Should show header on mobile
  const shouldShowHeaderOnMobile = isMobile ? !isAnyRiverExpanded : true

  return (
    <>
      {/* Hero container */}
      <div ref={heroSectionRef} className="relative" id="trips">
        {/* Welcome Section - Fixed position, fades out on scroll */}
        <div
          className="h-screen w-full flex flex-col items-center justify-center fixed top-0 left-0 z-30"
          style={{
            opacity: welcomeOpacity,
            pointerEvents: welcomeOpacity > 0.1 ? "auto" : "none",
          }}
        >
          {/* Background image for welcome section */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/homepage.jpeg"
              alt="Khenda Adventures - Rafting in Bhutan"
              fill
              className="object-cover brightness-50"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/60 to-emerald-800/60"></div>
          </div>

          <div className="text-center text-white p-6 max-w-3xl relative z-10">
            <h1 className="text-4xl md:text-7xl font-bold mb-4 md:mb-6">Welcome to Khenda Adventures</h1>
            <p className="text-lg md:text-2xl mb-6 md:mb-10">
              Eco-tourism rafting journeys through the heart of Bhutan
            </p>
            <Button
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white animate-bounce text-base md:text-lg px-6 py-5 md:px-8 md:py-6"
              onClick={scrollToRivers}
            >
              {isMobile ? "Tap Here to Begin Your Adventure" : "Click Here to Begin Your Adventure"}{" "}
              <ChevronDown className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* River Section with Header Overlay */}
        <div
          className="h-screen w-full fixed top-0 left-0 z-20"
          style={{
            opacity: riverSectionOpacity,
            pointerEvents: riverSectionClickable ? "auto" : "none",
          }}
        >
          {/* Scroll hint for mobile - repositions when Mangde Chhu is expanded */}
          {isMobile && showScrollHint && isInHeroSection && (
            <div
              className={`absolute transition-all duration-500 ease-in-out z-40 ${
                isMangdeExpanded()
                  ? "bottom-28 left-6" // Move to bottom left when Mangde is expanded
                  : "bottom-28 right-6" // Default position - moved higher to avoid iPhone bar
              }`}
              style={{ opacity: scrollHintOpacity }}
              onClick={scrollToAbout}
            >
              <div className="bg-black/40 backdrop-blur-sm text-white px-3 py-1.5 rounded-full flex items-center text-xs cursor-pointer">
                <span>Scroll down to learn our story</span>
                <ChevronDown className="ml-1 h-3 w-3 animate-bounce" />
              </div>
            </div>
          )}

          {/* Choose Your Adventure Heading - Different styles for mobile and desktop */}
          {titleVisible && (
            <>
              {isMobile ? (
                // Mobile header style - only visible when no river is expanded
                shouldShowHeaderOnMobile && (
                  <div
                    className="absolute top-0 left-0 right-0 z-30 bg-gradient-to-b from-black/70 to-transparent py-3 pt-8"
                    style={{ opacity: titleOpacity }}
                  >
                    <div className="flex items-center justify-center">
                      {/* Bhutan flag on the left */}
                      <div className="relative h-6 w-8 mr-2">
                        <Image
                          src="/images/bhutan-flag.webp"
                          alt="Bhutan Flag"
                          fill
                          className="object-cover rounded-sm"
                        />
                      </div>

                      <h2 className="text-xl font-bold text-white drop-shadow-lg">Choose Your Adventure</h2>

                      {/* Bhutan flag on the right */}
                      <div className="relative h-6 w-8 ml-2">
                        <Image
                          src="/images/bhutan-flag.webp"
                          alt="Bhutan Flag"
                          fill
                          className="object-cover rounded-sm"
                        />
                      </div>
                    </div>
                  </div>
                )
              ) : (
                // Desktop style - with Bhutan flags and opaque border, moved up slightly
                <div
                  className="absolute top-0 left-0 right-0 z-30 flex justify-center"
                  style={{ opacity: titleOpacity, marginTop: "16px" }} // Moved up from default mt-6/mt-8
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
                        <Image
                          src="/images/bhutan-flag.webp"
                          alt="Bhutan Flag"
                          fill
                          className="object-cover rounded-sm"
                        />
                      </div>

                      <div>
                        <h2 className="text-xl md:text-3xl font-bold text-white mb-0 md:mb-1 drop-shadow-lg">
                          Choose Your Adventure
                        </h2>
                        <p className="text-xs md:text-base text-white italic max-w-xl mx-auto">
                          Each river offers a unique path through Bhutan's wild heart — discover your journey.
                        </p>
                      </div>

                      {/* Bhutan flag on the right */}
                      <div className="relative h-8 w-12 md:h-10 md:w-16 ml-2 md:ml-4">
                        <Image
                          src="/images/bhutan-flag.webp"
                          alt="Bhutan Flag"
                          fill
                          className="object-cover rounded-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* River Cards Section - Different display for mobile and desktop */}
          <div className="h-full flex flex-col md:flex-row pb-16 md:pb-0">
            {rivers.map((river) => (
              <div
                key={river.id}
                className={`relative overflow-hidden transition-all duration-500 ease-in-out flex-1 flex items-center justify-center
                  ${activeRiver === river.id ? "md:flex-[2]" : "md:flex-1"}
                  ${activeRiver !== null && activeRiver !== river.id ? "md:flex-[0.8]" : ""}
                  ${isMobile ? (expandedRiver === river.id ? "min-h-[45vh]" : "min-h-[20vh]") : ""}
                `}
              >
                <div className="absolute inset-0">
                  <Image
                    src={river.images[0] || "/placeholder.svg"}
                    alt={`${river.name} in Bhutan`}
                    fill
                    className="object-cover brightness-75 transition-transform duration-700 ease-in-out hover:scale-105"
                    unoptimized={river.images[0].startsWith("https://")} // Use unoptimized for external URLs
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>
                </div>

                {/* Mobile View - Enhanced with more detailed expandable cards */}
                {isMobile ? (
                  <div className="relative z-10 text-white w-full p-4">
                    <div className="flex justify-between items-center">
                      <h2 className="text-xl font-bold drop-shadow-lg">{river.name}</h2>
                      <button
                        className="p-1 focus:outline-none"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleRiverClick(river.id, true)
                        }}
                        aria-label={expandedRiver === river.id ? "Collapse details" : "Expand details"}
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-300 ${expandedRiver === river.id ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>

                    {/* Always visible tags */}
                    <div className="flex gap-2 mt-1">
                      <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full">
                        {river.class}
                      </span>
                      <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full">
                        {river.duration}
                      </span>
                    </div>

                    {/* Expanded content */}
                    <div
                      className={`overflow-hidden transition-all duration-500 ease-in-out mt-3
        ${expandedRiver === river.id ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
      `}
                    >
                      <div className="bg-black/30 backdrop-blur-sm p-3 rounded-lg">
                        <p className="text-sm">{river.description}</p>
                      </div>

                      <div className="text-center mt-3">
                        <span
                          className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1 inline-block text-sm"
                          onClick={() => handleRiverClick(river.id)}
                        >
                          Tap for details
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Desktop View - Exactly as in v72 */
                  <div
                    className="relative z-10 text-white text-center p-4 md:p-8 transition-opacity duration-300 cursor-pointer w-full h-full flex flex-col justify-center"
                    onClick={() => handleRiverClick(river.id)}
                    onMouseEnter={() => setActiveRiver(river.id)}
                    onMouseLeave={() => setActiveRiver(null)}
                  >
                    <h2 className="text-xl md:text-4xl font-bold mb-2 drop-shadow-lg">{river.name}</h2>

                    {/* Always visible info */}
                    <div className="flex justify-center gap-2 md:gap-4 mb-2 md:mb-4">
                      <span className="bg-white/20 backdrop-blur-sm text-white text-xs md:text-sm font-medium px-2 py-0.5 rounded-full">
                        {river.class}
                      </span>
                      <span className="bg-white/20 backdrop-blur-sm text-white text-xs md:text-sm font-medium px-2 py-0.5 rounded-full">
                        {river.duration}
                      </span>
                    </div>

                    {/* Description - visible on hover for desktop */}
                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden 
                        ${activeRiver === river.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
                      `}
                    >
                      <p className="mb-3 max-w-xs mx-auto drop-shadow-md bg-black/30 backdrop-blur-sm p-2 md:p-3 rounded-lg text-xs md:text-base">
                        {river.description}
                      </p>
                      <div
                        className={`bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1 md:px-4 md:py-2 inline-block transition-all duration-300 text-sm
                          ${activeRiver === river.id ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"}
                        `}
                      >
                        Click for more info
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button - Replaced with a more subtle version similar to mobile */}
          {showLearnButton && (
            <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 transition-all duration-500 animate-fadeIn">
              <div
                className="bg-black/40 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center text-sm md:text-base cursor-pointer hover:bg-black/50"
                onClick={scrollToAbout}
              >
                <span>Scroll down to learn our story</span>
                <ChevronDown className="ml-2 h-4 w-4 md:h-5 md:w-5 animate-bounce" />
              </div>
            </div>
          )}
        </div>

        {/* Spacer div to ensure proper scrolling - allows content below to be visible */}
        <div style={{ height: `${viewportHeight * 2}px` }}></div>
      </div>

      {/* River Detail Modal - Mobile-optimized version */}
      <Dialog
        open={isModalOpen}
        onOpenChange={(open) => {
          setIsModalOpen(open)
        }}
      >
        <DialogContent
          className={`${isMobile ? "max-w-[95%] p-4" : "sm:max-w-[700px] p-6"} max-h-[90vh] overflow-y-auto`}
        >
          <DialogHeader>
            <DialogTitle className={`${isMobile ? "text-xl" : "text-2xl"} text-emerald-800`}>
              {getSelectedRiver()?.name}
            </DialogTitle>
          </DialogHeader>

          {/* Image Carousel */}
          <div
            className={`relative ${isMobile ? "h-52" : "h-64 md:h-72"} mb-4 rounded-md overflow-hidden`}
            onMouseEnter={() => setAutoplayPaused(true)}
            onMouseLeave={() => setAutoplayPaused(false)}
          >
            {getSelectedRiver()?.images.map((image, index) => (
              <div
                key={`image-${index}`}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  currentImageIndex === index ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${getSelectedRiver()?.name} - Rafting adventure in Bhutan`}
                  fill
                  className="object-cover"
                  unoptimized={image.startsWith("https://")} // Use unoptimized for external URLs
                />
              </div>
            ))}

            {/* Navigation controls - only show if there are multiple images */}
            {getSelectedRiver()?.images.length > 1 && (
              <>
                <button
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 z-10"
                  onClick={handlePrevImage}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <button
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 z-10"
                  onClick={handleNextImage}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                {/* Image indicators */}
                <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1 z-10">
                  {getSelectedRiver()?.images.map((_, index) => (
                    <button
                      key={`indicator-${index}`}
                      className={`w-2 h-2 rounded-full ${currentImageIndex === index ? "bg-white" : "bg-white/50"}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        setCurrentImageIndex(index)
                        setAutoplayPaused(true)
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Mobile-optimized content */}
          {isMobile ? (
            <div className="space-y-4">
              {/* Trip Details - Compact for mobile */}
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {getSelectedRiver()?.duration}
                </span>
                <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {getSelectedRiver()?.class}
                </span>
              </div>

              {/* Description - Enhanced for mobile */}
              <div className="bg-gray-50 p-3 rounded-lg text-sm">
                <p className="text-stone-700">{getSelectedRiver()?.description}</p>
              </div>

              {/* Formatted river details based on which river is selected */}
              <div className="bg-gray-50 p-3 rounded-lg">
                {getSelectedRiver()?.id === "manas-river" && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🌿</span>
                      <h3 className="text-base font-semibold text-emerald-800">Royal Manas River</h3>
                    </div>
                    <div className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-md inline-block text-xs">
                      Beginner-Friendly | Class II–III
                    </div>
                    <p className="text-xs text-stone-700">
                      Perfect for: Families, wildlife lovers, and those seeking a relaxed journey
                    </p>
                    <p className="text-xs text-stone-700">
                      Rapids: Gentle Class II–III, with smooth stretches for soaking in the scenery
                    </p>
                    <p className="text-xs text-stone-700 border-l-2 border-emerald-200 pl-2 italic">
                      Whether you float for half a day or join a full expedition, the Manas is all about beauty,
                      culture, and calm adventure.
                    </p>
                  </div>
                )}

                {getSelectedRiver()?.id === "drangme-chhu" && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🌄</span>
                      <h3 className="text-base font-semibold text-blue-800">Drangme Chhu River</h3>
                    </div>
                    <div className="bg-blue-50 text-blue-800 px-3 py-1 rounded-md inline-block text-xs">
                      Expedition River | Class III+–IV
                    </div>
                    <p className="text-xs text-stone-700">Ideal for: Strong intermediates and experienced paddlers</p>
                    <p className="text-xs text-stone-700">Rapids: Adventurous yet manageable Class III+–IV</p>
                    <p className="text-xs text-stone-700 border-l-2 border-blue-200 pl-2 italic">
                      What makes the Drangme special is its blend of remote terrain and nonstop action, linking east
                      Bhutan to the lowland forests.
                    </p>
                  </div>
                )}

                {getSelectedRiver()?.id === "mangde-chhu" && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">⚡</span>
                      <h3 className="text-base font-semibold text-amber-800">Mangde Chhu River</h3>
                    </div>
                    <div className="bg-amber-50 text-amber-800 px-3 py-1 rounded-md inline-block text-xs">
                      Technical + High-Adrenaline | Class IV–IV+
                    </div>
                    <p className="text-xs text-stone-700">Best for: Expert paddlers seeking adrenaline</p>
                    <p className="text-xs text-stone-700">
                      Rapids: Thrilling Class IV–IV+, including the legendary Ema Datshi Canyon
                    </p>
                    <p className="text-xs text-stone-700 border-l-2 border-amber-200 pl-2 italic">
                      The Mangde is a wild and raw playground — big boofs, tight lines, cinematic gorges, and adrenaline
                      in every corner.
                    </p>
                  </div>
                )}
              </div>

              {/* Highlights - Compact grid for mobile */}
              <div>
                <h4 className="text-xs font-medium text-earth-600 mb-2">HIGHLIGHTS</h4>
                <div className="flex flex-wrap gap-1.5">
                  {getSelectedRiver()?.highlights.map((highlight, index) => (
                    <span
                      key={index}
                      className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full flex items-center"
                    >
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1"></span>
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              {/* Map - Compact for mobile */}
              <div className="rounded-md overflow-hidden shadow-sm">
                <div className="flex items-center bg-earth-100 px-2 py-1.5">
                  <MapPin className="h-3 w-3 text-moss-600 mr-1.5" />
                  <h4 className="text-xs font-medium text-earth-700">Location</h4>
                </div>
                <div dangerouslySetInnerHTML={{ __html: getSelectedRiver()?.mapEmbed || "" }} />
              </div>

              {/* Action buttons */}
              <div className="flex flex-col gap-2">
                <Button
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm py-2"
                  onClick={scrollToBooking}
                >
                  Book This Adventure
                </Button>

                <button
                  className="text-xs text-earth-600 hover:text-earth-800 flex items-center justify-center"
                  onClick={() => setIsModalOpen(false)}
                >
                  <ChevronLeft className="h-3 w-3 mr-1" /> Back to rivers
                </button>
              </div>
            </div>
          ) : (
            /* Desktop version - unchanged from v72 */
            <>
              {/* Trip Details */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-earth-600 mb-2">Trip Details</h4>
                <div className="flex gap-4">
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {getSelectedRiver()?.duration}
                  </span>
                  <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {getSelectedRiver()?.class}
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-earth-600 mb-2">Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  {getSelectedRiver()?.highlights.map((highlight, index) => (
                    <span
                      key={index}
                      className="bg-emerald-100 text-emerald-800 text-xs font-medium px-2.5 py-1.5 rounded-full flex items-center"
                    >
                      <span className="w-2 h-2 bg-emerald-500 rounded-full mr-1.5"></span>
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-earth-200 my-4"></div>

              {/* Description with animation - Formatted for better readability */}
              <div className="animate-fadeIn space-y-4">
                {getSelectedRiver()?.id === "manas-river" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🌿</span>
                      <h3 className="text-xl font-semibold text-emerald-800">Royal Manas River</h3>
                    </div>
                    <div className="bg-emerald-50 text-emerald-800 px-4 py-2 rounded-md inline-block mb-4">
                      Beginner-Friendly | Class II–III
                    </div>

                    <p className="text-stone-700">
                      The Manas River flows through the lush Royal Manas National Park and offers Bhutan's most
                      beginner-friendly rafting experience.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div className="bg-gray-50 p-4 rounded-md">
                        <h4 className="font-medium text-emerald-700 mb-2">Perfect for:</h4>
                        <p className="text-stone-600">Families, wildlife lovers, and those seeking a relaxed journey</p>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-md">
                        <h4 className="font-medium text-emerald-700 mb-2">Rapids:</h4>
                        <p className="text-stone-600">
                          Gentle Class II–III, with smooth stretches for soaking in the scenery
                        </p>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-md md:col-span-2">
                        <h4 className="font-medium text-emerald-700 mb-2">Highlights:</h4>
                        <p className="text-stone-600">
                          Traditional villages, suspension bridges, dense jungle, and rare bird sightings
                        </p>
                      </div>
                    </div>

                    <p className="text-stone-700 border-l-4 border-emerald-200 pl-4 italic">
                      Whether you float for half a day or join a full expedition, the Manas is all about beauty,
                      culture, and calm adventure. Expect peaceful waters, quiet eddies for fishing, and the chance to
                      deeply connect with Bhutan's wilderness — no intense rapids required.
                    </p>
                  </div>
                )}

                {getSelectedRiver()?.id === "drangme-chhu" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🌄</span>
                      <h3 className="text-xl font-semibold text-blue-800">Drangme Chhu River</h3>
                    </div>
                    <div className="bg-blue-50 text-blue-800 px-4 py-2 rounded-md inline-block mb-4">
                      Expedition River | Class III+–IV
                    </div>

                    <p className="text-stone-700">
                      Bhutan's longest and most varied river, the Drangme Chhu, is a dream for adventurous paddlers.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div className="bg-gray-50 p-4 rounded-md">
                        <h4 className="font-medium text-blue-700 mb-2">Ideal for:</h4>
                        <p className="text-stone-600">Strong intermediates and experienced paddlers</p>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-md">
                        <h4 className="font-medium text-blue-700 mb-2">Rapids:</h4>
                        <p className="text-stone-600">Adventurous yet manageable Class III+–IV</p>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-md md:col-span-2">
                        <h4 className="font-medium text-blue-700 mb-2">Length:</h4>
                        <p className="text-stone-600">Over 60 km of continuous river</p>
                      </div>
                    </div>

                    <p className="text-stone-700 border-l-4 border-blue-200 pl-4 italic">
                      What makes the Drangme special is its blend of remote terrain and nonstop action. You'll paddle
                      through wide valleys, forested gorges, and cascading wave trains, linking east Bhutan to the
                      lowland forests — with long, scenic days and cultural glimpses throughout. This is the kind of
                      deep-immersion adventure you'll never forget.
                    </p>
                  </div>
                )}

                {getSelectedRiver()?.id === "mangde-chhu" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">⚡</span>
                      <h3 className="text-xl font-semibold text-amber-800">Mangde Chhu River</h3>
                    </div>
                    <div className="bg-amber-50 text-amber-800 px-4 py-2 rounded-md inline-block mb-4">
                      Technical + High-Adrenaline | Class IV–IV+
                    </div>

                    <p className="text-stone-700">
                      For paddlers craving Bhutan's most technical whitewater, the Mangde Chhu is unmatched.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div className="bg-gray-50 p-4 rounded-md">
                        <h4 className="font-medium text-amber-700 mb-2">Best for:</h4>
                        <p className="text-stone-600">Expert paddlers seeking adrenaline</p>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-md">
                        <h4 className="font-medium text-amber-700 mb-2">Rapids:</h4>
                        <p className="text-stone-600">
                          Thrilling Class IV–IV+, including the legendary Ema Datshi Canyon
                        </p>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-md md:col-span-2">
                        <h4 className="font-medium text-amber-700 mb-2">Routes:</h4>
                        <p className="text-stone-600">From short 6 km warm-ups to 29 km multi-day missions</p>
                      </div>
                    </div>

                    <p className="text-stone-700 border-l-4 border-amber-200 pl-4 italic">
                      The Mangde is a wild and raw playground — big boofs, tight lines, cinematic gorges, and adrenaline
                      in every corner. While logistics and access are challenging, the reward is a high-adventure trip
                      deep into one of Bhutan's most powerful landscapes. Not for the faint of heart, but unforgettable
                      for the bold.
                    </p>
                  </div>
                )}
              </div>

              {/* Map */}
              <div className="mt-6 rounded-md overflow-hidden shadow-md animate-fadeIn">
                <div className="flex items-center bg-earth-100 px-3 py-2">
                  <MapPin className="h-4 w-4 text-moss-600 mr-2" />
                  <h4 className="text-sm font-medium text-earth-700">River Location</h4>
                </div>
                <div dangerouslySetInnerHTML={{ __html: getSelectedRiver()?.mapEmbed || "" }} />
              </div>

              <div className="mt-6 flex flex-col gap-3">
                {/* Changed to scroll to booking section instead of external link */}
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" onClick={scrollToBooking}>
                  Book This Adventure
                </Button>

                <button
                  className="text-sm text-earth-600 hover:text-earth-800 flex items-center justify-center"
                  onClick={() => setIsModalOpen(false)}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" /> Back to rivers
                </button>
              </div>
            </>
          )}

          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </>
  )
}
