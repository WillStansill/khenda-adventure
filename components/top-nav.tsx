"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X, Megaphone, ArrowRight } from "lucide-react"
import type { Announcement } from "@/sanity/queries"

const NAV_LINKS = [
  { id: "adventures", label: "Adventures" },
  { id: "about", label: "Our Story" },
  { id: "wilderness", label: "Wilderness" },
  { id: "heritage", label: "Heritage" },
  { id: "guides", label: "Guides" },
  { id: "experiences", label: "Reviews" },
  { id: "contact", label: "Contact" },
]

type Props = {
  /** When true, the nav is rendered transparent over the hero until the user scrolls. */
  transparentOverHero?: boolean
  /** Optional notice from the Website Editor → "Notice Banner". */
  notice?: Announcement | null
}

const TONE_CLASSES: Record<NonNullable<Announcement["tone"]>, string> = {
  good: "bg-emerald-700 text-white",
  warning: "bg-amber-500 text-earth-900",
  info: "bg-sky-700 text-white",
}

export default function TopNav({ transparentOverHero = true, notice }: Props) {
  const [scrolled, setScrolled] = useState(!transparentOverHero)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!transparentOverHero) return
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [transparentOverHero])

  const goTo = (id: string) => {
    setMobileOpen(false)
    if (typeof window === "undefined") return
    if (window.location.pathname !== "/") {
      window.location.href = `/#${id}`
      return
    }
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const onLight = scrolled || mobileOpen
  const showNotice = Boolean(notice?.message)
  const noticeHref = notice?.linkUrl?.trim()
  const noticeIsAnchor = noticeHref?.startsWith("#")

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        onLight
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-earth-100"
          : "bg-transparent"
      }`}
    >
      {/* Notice banner — controlled from the editor */}
      {showNotice && (
        <div className={`${TONE_CLASSES[notice?.tone || "info"]} text-xs md:text-sm`}>
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex items-center justify-center gap-2 md:gap-3 text-center">
            <Megaphone className="w-3.5 h-3.5 flex-shrink-0 opacity-90" />
            <span className="font-medium leading-snug">{notice?.message}</span>
            {noticeHref && notice?.linkLabel && (
              noticeIsAnchor ? (
                <button
                  onClick={() => goTo(noticeHref.slice(1))}
                  className="inline-flex items-center gap-1 underline underline-offset-2 font-semibold whitespace-nowrap"
                >
                  {notice.linkLabel}
                  <ArrowRight className="w-3 h-3" />
                </button>
              ) : (
                <a
                  href={noticeHref}
                  target={noticeHref.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-2 font-semibold whitespace-nowrap"
                >
                  {notice.linkLabel}
                  <ArrowRight className="w-3 h-3" />
                </a>
              )
            )}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Brand */}
        <Link
          href="/"
          className={`font-serif text-lg md:text-xl font-bold transition-colors ${
            onLight ? "text-earth-900" : "text-white drop-shadow-md"
          }`}
        >
          Khenda Adventures
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => goTo(l.id)}
              className={`text-sm font-medium tracking-wide transition-colors ${
                onLight
                  ? "text-earth-700 hover:text-emerald-700"
                  : "text-white/90 hover:text-white drop-shadow"
              }`}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => goTo("booking")}
            className="ml-2 inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-emerald-700/20 transition-all hover:-translate-y-0.5"
          >
            Book Now
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className={`md:hidden p-2 rounded-full transition-colors ${
            onLight ? "text-earth-800 hover:bg-earth-100" : "text-white hover:bg-white/10"
          }`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile sheet */}
      {mobileOpen && (
        <div className="md:hidden border-t border-earth-100 bg-white/95 backdrop-blur-md">
          <nav className="px-5 py-3 flex flex-col">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => goTo(l.id)}
                className="text-left py-3 text-earth-800 font-medium border-b border-earth-100 last:border-b-0"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => goTo("booking")}
              className="mt-3 mb-2 w-full bg-emerald-700 text-white font-semibold rounded-full py-3"
            >
              Book Now
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
