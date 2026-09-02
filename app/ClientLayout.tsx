"use client"

import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { useEffect } from "react"

const inter = Inter({ subsets: ["latin"] })

function InitialScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return
    // If the URL points at a section (e.g. /#booking from a trip page or the
    // notice banner), let the browser land there instead of forcing the top.
    if (window.location.hash) {
      const el = document.getElementById(window.location.hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: "instant", block: "start" })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [])
  return null
}

function ScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("section, .reveal-card")
    if (!els.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    )

    els.forEach((el) => {
      // Only animate sections that aren't the hero
      if (!el.closest("[data-hero]")) {
        el.classList.add("reveal")
        observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [])

  return null
}

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <InitialScroll />
          <ScrollReveal />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
