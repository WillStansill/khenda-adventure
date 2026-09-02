"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"
import { imageUrl } from "@/sanity/image"
import type { Testimonial } from "@/sanity/queries"
import { countryNameFromCode } from "@/lib/countries"

type DisplayTestimonial = {
  id: string
  name: string
  country: string
  countryCode: string
  location: string
  photoUrl: string
  quote: string
  mobileQuote: string
}

const FALLBACK: DisplayTestimonial[] = [
  {
    id: "1", name: "Tsering", country: "Bhutan", countryCode: "bt", location: "Royal Manas",
    photoUrl: "/images/our-experience3.jpeg",
    quote: "We rafted Royal Manas during monsoon season — it was epic! Ugyen and his team are legends. As a local, I've seen many tour operators, but Khenda's commitment to our communities sets them apart.",
    mobileQuote: "Rafting Royal Manas was epic! Khenda's commitment to local communities truly sets them apart.",
  },
  {
    id: "2", name: "Binny", country: "India", countryCode: "in", location: "Fishing",
    photoUrl: "/images/fishing-new1-updated.jpeg",
    quote: "Panbang is a beautiful place full of wild flora and fauna. One of the healthiest rivers I have seen so far! The full package for adventure lovers!",
    mobileQuote: "Panbang has the healthiest rivers I've seen! Perfect for adventure lovers!",
  },
  {
    id: "3", name: "Will", country: "United States", countryCode: "us", location: "Drangme River",
    photoUrl: "/images/our-experience2.jpeg",
    quote: "The Drangme River expedition exceeded all expectations. The guides' expertise and hospitality made this trip unforgettable. Khenda Adventures delivers an authentic Bhutanese experience.",
    mobileQuote: "Drangme River expedition was unforgettable. Authentic Bhutanese experience with expert guides.",
  },
  {
    id: "4", name: "Christian", country: "United States", countryCode: "us", location: "Luxury Camping",
    photoUrl: "/images/our-experience4.jpeg",
    quote: "The luxury camping experience was incredible. Waking up to misty mountains and pristine rivers while enjoying delicious local cuisine - Khenda Adventures knows how to blend comfort with adventure.",
    mobileQuote: "Luxury camping with misty mountains, pristine rivers, and delicious local cuisine.",
  },
]

type Props = {
  testimonials?: Testimonial[]
}

export default function TestimonialCarousel({ testimonials: sanityTestimonials }: Props) {
  const testimonials: DisplayTestimonial[] =
    sanityTestimonials && sanityTestimonials.length > 0
      ? sanityTestimonials.map((t) => ({
          id: t._id,
          name: t.name,
          country: t.country?.trim() || countryNameFromCode(t.countryCode),
          countryCode: (t.countryCode || "un").toLowerCase(),
          location: t.tripLocation || "",
          photoUrl: imageUrl(t.photo, "/images/our-experience3.jpeg", { width: 1600, height: 900 }),
          quote: t.quote,
          mobileQuote: t.mobileQuote || t.quote,
        }))
      : FALLBACK

  const [activeIndex, setActiveIndex] = useState(0)
  const [prevIndex, setPrevIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isPaused || isTransitioning || testimonials.length <= 1) {
      if (autoplayTimerRef.current) clearTimeout(autoplayTimerRef.current)
      return
    }
    autoplayTimerRef.current = setTimeout(() => handleNext(), 6000)
    return () => {
      if (autoplayTimerRef.current) clearTimeout(autoplayTimerRef.current)
    }
  }, [activeIndex, isPaused, isTransitioning, testimonials.length])

  const handleSlideChange = (direction: "prev" | "next") => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setPrevIndex(activeIndex)
    direction === "prev" ? handlePrev() : handleNext()
    setTimeout(() => setIsTransitioning(false), 1500)
  }
  const handleNext = () => {
    setPrevIndex(activeIndex)
    setActiveIndex((p) => (p + 1) % testimonials.length)
  }
  const handlePrev = () => {
    setPrevIndex(activeIndex)
    setActiveIndex((p) => (p === 0 ? testimonials.length - 1 : p - 1))
  }

  if (testimonials.length === 0) return null

  return (
    <section id="experiences" className="relative bg-earth-50 py-10 md:py-16">
      <div className="max-w-6xl mx-auto mb-6 md:mb-8 px-4 text-center">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="h-px w-8 bg-moss-400" />
          <span className="uppercase tracking-[0.2em] text-xs font-semibold text-moss-700">
            Guest Voices
          </span>
          <span className="h-px w-8 bg-moss-400" />
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-earth-900">Guest Experiences</h2>
      </div>

      <div
        className="w-full md:w-[90%] mx-auto h-[40vh] md:h-[45vh] overflow-hidden rounded-xl shadow-lg relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {testimonials.map((t, index) => (
          <div
            key={`testimonial-${t.id}`}
            className={`absolute inset-0 transition-opacity duration-2000 ease-in-out overflow-hidden rounded-xl shadow-md ${
              index === activeIndex ? "opacity-100 z-20" : index === prevIndex ? "opacity-0 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className="absolute inset-0 w-full h-full">
              <Image
                src={t.photoUrl}
                alt={`${t.name} from ${t.country}`}
                fill
                className="object-cover"
                priority={index === 0 || index === activeIndex}
                placeholder="blur"
                blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSIzMCIgdmlld0JveD0iMCAwIDQwIDMwIj48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iMzAiIGZpbGw9IiMzZDVjM2QiLz48L3N2Zz4="
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent from-10% via-black/50 via-40% to-black/80" />
            </div>
            <div className="absolute inset-0 flex items-center justify-end">
              <div className="w-full md:w-3/5 p-4 md:p-8 lg:p-10">
                {t.location && (
                  <div className="mb-2 md:mb-4">
                    <span className="inline-block bg-moss-700/30 backdrop-blur-sm text-white px-2 md:px-3 py-0.5 md:py-1 rounded-full text-xs md:text-sm font-medium">
                      {t.location}
                    </span>
                  </div>
                )}
                <div className="mb-3 md:mb-5">
                  <p className="text-sm md:text-lg lg:text-xl text-white leading-relaxed drop-shadow-md line-clamp-3 md:line-clamp-4 font-serif italic">
                    "{isMobile ? t.mobileQuote : t.quote}"
                  </p>
                </div>
                <div className="flex items-center justify-end">
                  <h3 className="text-base md:text-lg font-medium text-white mr-2 drop-shadow-md">{t.name}</h3>
                  <img
                    src={`https://flagcdn.com/w40/${t.countryCode}.png`}
                    alt={t.country}
                    className="h-4 md:h-5 w-auto drop-shadow-md"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}

        {!isMobile && testimonials.length > 1 && (
          <>
            <button
              onClick={() => handleSlideChange("prev")}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 shadow-md z-30 transition-all backdrop-blur-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => handleSlideChange("next")}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 shadow-md z-30 transition-all backdrop-blur-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {testimonials.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-30">
            {testimonials.map((_, index) => (
              <button
                key={`dot-${index}`}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "bg-white w-3" : "bg-white/50"
                }`}
                onClick={() => {
                  if (!isTransitioning) {
                    setIsTransitioning(true)
                    setPrevIndex(activeIndex)
                    setActiveIndex(index)
                    setTimeout(() => setIsTransitioning(false), 2000)
                  }
                }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <style jsx global>{`
        .duration-2000 {
          transition-duration: 2000ms;
        }
      `}</style>
    </section>
  )
}
