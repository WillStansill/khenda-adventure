"use client"

import { useState, useEffect } from "react"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  Home,
  Waves,
  BookOpen,
  TreePine,
  Heart,
  Users,
  Star,
  Calendar,
  Mail,
} from "lucide-react"

const NAV_ITEMS = [
  { id: "trips", label: "Top", icon: Home },
  { id: "adventures", label: "Adventures", icon: Waves },
  { id: "about", label: "Our Story", icon: BookOpen },
  { id: "wilderness", label: "Wilderness", icon: TreePine },
  { id: "heritage", label: "Heritage", icon: Heart },
  { id: "guides", label: "Guides", icon: Users },
  { id: "experiences", label: "Reviews", icon: Star },
  { id: "booking", label: "Book Now", icon: Calendar },
  { id: "contact", label: "Contact", icon: Mail },
]

export default function FloatingNavigation() {
  const [activeSection, setActiveSection] = useState("trips")
  const [isHovered, setIsHovered] = useState(false)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top that's currently intersecting
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length === 0) return
        visible.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
        )
        const top = visible.find((e) => e.boundingClientRect.top >= -50) || visible[0]
        if (top?.target?.id) setActiveSection(top.target.id)
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    )

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [isMobile])

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
    else if (sectionId === "trips") window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (isMobile) return null

  return (
    <div
      className="fixed right-0 top-0 h-full w-[100px] z-50 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`h-full w-full bg-black/80 backdrop-blur-sm shadow-2xl border-l border-white/10 flex flex-col justify-center items-center space-y-2.5 transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-60"
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id

          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="flex flex-col items-center gap-1 group"
              title={item.label}
            >
              <span
                className={`p-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-emerald-600 text-white scale-110 shadow-lg shadow-emerald-500/30"
                    : "text-white/60 group-hover:text-white group-hover:bg-white/10 group-hover:scale-105"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span
                className={`text-[10px] font-medium tracking-wide transition-colors duration-300 leading-tight text-center ${
                  isActive ? "text-emerald-300" : "text-white/40 group-hover:text-white/70"
                }`}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
