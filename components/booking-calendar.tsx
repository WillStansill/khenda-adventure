"use client"

import type React from "react"
import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronLeft, ChevronRight, MessageCircle, Mail } from "lucide-react"
import type { BookedDate, Trip } from "@/sanity/queries"

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

const FALLBACK_TRIPS: Trip[] = [
  {
    _id: "royal-manas", name: "Royal Manas (1-Day Rafting)", slug: "royal-manas",
    price: 150, priceSuffix: "per person", duration: "1 day", difficulty: "Moderate",
    shortDescription: "Day trip through Royal Manas National Park.",
    minPeople: 2, maxPeople: 8,
  },
  {
    _id: "drangme", name: "Drangme River (3-Day)", slug: "drangme",
    price: 450, priceSuffix: "per person", duration: "3 days", difficulty: "Challenging",
    shortDescription: "Multi-day expedition with camping.",
    minPeople: 4, maxPeople: 10,
  },
  {
    _id: "mangde", name: "Mangde Wilderness (2-Day)", slug: "mangde",
    price: 320, priceSuffix: "per person", duration: "2 days", difficulty: "Moderate-Challenging",
    shortDescription: "Remote Mangde with overnight camp.",
    minPeople: 4, maxPeople: 8,
  },
  {
    _id: "panbang-day", name: "Panbang Day Float", slug: "panbang-day",
    price: 75, priceSuffix: "per person", duration: "Half day", difficulty: "Easy",
    shortDescription: "Gentle float for families.",
    minPeople: 2, maxPeople: 12,
  },
  {
    _id: "fishing", name: "Golden Mahseer Fishing", slug: "fishing",
    price: 220, priceSuffix: "per person", duration: "1 day", difficulty: "Moderate",
    shortDescription: "Catch-and-release Mahseer fishing.",
    minPeople: 1, maxPeople: 4,
  },
  {
    _id: "custom", name: "Custom Adventure", slug: "custom",
    price: 0, priceSuffix: "contact for quote", duration: "Flexible", difficulty: "Your Choice",
    shortDescription: "Tailored adventure based on your plans.",
    minPeople: 2, maxPeople: 20,
  },
]

type Props = {
  trips?: Trip[]
  bookedDates?: BookedDate[]
  whatsappNumber?: string
}

function pad(n: number) {
  return n.toString().padStart(2, "0")
}

/** Expand booked-date entries (single day or ranges) into a Set of YYYY-MM-DD */
function expandBookedDates(entries: BookedDate[]): Set<string> {
  const set = new Set<string>()
  for (const entry of entries) {
    const start = new Date(entry.startDate)
    const end = entry.endDate ? new Date(entry.endDate) : new Date(entry.startDate)
    const cur = new Date(start)
    while (cur <= end) {
      set.add(`${cur.getFullYear()}-${pad(cur.getMonth() + 1)}-${pad(cur.getDate())}`)
      cur.setDate(cur.getDate() + 1)
    }
  }
  return set
}

export default function BookingCalendar({
  trips: sanityTrips,
  bookedDates: sanityBookedDates = [],
  whatsappNumber = "97517150141",
}: Props) {
  const trips = sanityTrips && sanityTrips.length > 0 ? sanityTrips : FALLBACK_TRIPS

  const today = new Date()
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth())
  const [selectedYear, setSelectedYear] = useState(today.getFullYear())
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [groupSize, setGroupSize] = useState("2")
  const [selectedTripSlug, setSelectedTripSlug] = useState(trips[0]?.slug || "")

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [message, setMessage] = useState("")
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const bookedSet = useMemo(() => expandBookedDates(sanityBookedDates), [sanityBookedDates])

  // Allow the Adventures cards to pre-select a trip
  useEffect(() => {
    const handler = (e: Event) => {
      const slug = (e as CustomEvent).detail?.slug
      if (slug && trips.some((t) => t.slug === slug)) setSelectedTripSlug(slug)
    }
    window.addEventListener("preselect-trip", handler)
    try {
      const stored = sessionStorage.getItem("preselectedTrip")
      if (stored && trips.some((t) => t.slug === stored)) {
        setSelectedTripSlug(stored)
        sessionStorage.removeItem("preselectedTrip")
      }
    } catch {}
    return () => window.removeEventListener("preselect-trip", handler)
  }, [trips])

  const yearOptions = [today.getFullYear(), today.getFullYear() + 1, today.getFullYear() + 2]

  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate()
  const firstDayOfMonth = new Date(selectedYear, selectedMonth, 1).getDay()

  const dateKey = (day: number) => `${selectedYear}-${pad(selectedMonth + 1)}-${pad(day)}`
  const isDateBooked = (day: number) => bookedSet.has(dateKey(day))
  const isDateInPast = (day: number) => {
    const d = new Date(selectedYear, selectedMonth, day)
    const t = new Date()
    t.setHours(0, 0, 0, 0)
    return d < t
  }
  const isToday = (day: number) =>
    day === today.getDate() && selectedMonth === today.getMonth() && selectedYear === today.getFullYear()

  const goToPrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11)
      setSelectedYear((y) => y - 1)
    } else setSelectedMonth((m) => m - 1)
  }
  const goToNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0)
      setSelectedYear((y) => y + 1)
    } else setSelectedMonth((m) => m + 1)
  }

  const selectedTrip = trips.find((t) => t.slug === selectedTripSlug) || trips[0]

  const generateCalendarDays = () => {
    const days: React.ReactNode[] = []
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-9 w-9 md:h-11 md:w-11" />)
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const booked = isDateBooked(day)
      const past = isDateInPast(day)
      const todayDate = isToday(day)
      const selected = selectedDate === day && !past && !booked
      const disabled = booked || past

      // Build classes deliberately so selected always wins.
      let cls =
        "relative h-9 w-9 md:h-11 md:w-11 rounded-full flex items-center justify-center text-xs md:text-sm transition-all duration-150 font-medium "
      if (selected) {
        cls +=
          "bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/40 scale-105 "
      } else if (booked) {
        cls += "bg-amber-100 text-amber-800 line-through cursor-not-allowed "
      } else if (past) {
        cls += "text-earth-300 cursor-not-allowed "
      } else {
        cls +=
          "text-earth-800 hover:bg-emerald-100 hover:text-emerald-800 hover:scale-105 "
      }

      days.push(
        <button
          key={`day-${day}`}
          type="button"
          className={cls}
          onClick={() => {
            if (!disabled) {
              setSelectedDate(day)
              if (formErrors.date) setFormErrors((p) => ({ ...p, date: "" }))
            }
          }}
          disabled={disabled}
          aria-label={`${monthNames[selectedMonth]} ${day}, ${selectedYear}${booked ? " (booked)" : past ? " (past)" : ""}`}
          aria-pressed={selected}
        >
          <span className="relative z-10">{day}</span>
          {todayDate && !selected && (
            <span
              className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-emerald-600"
              aria-hidden
            />
          )}
        </button>
      )
    }
    return days
  }

  const buildWhatsAppMessage = () => {
    const lines = [
      `Hello Khenda Adventures! I'd like to book a trip.`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      whatsapp ? `WhatsApp: ${whatsapp}` : "",
      `Trip: ${selectedTrip?.name || "(not selected)"}`,
      selectedDate
        ? `Preferred Date: ${monthNames[selectedMonth]} ${selectedDate}, ${selectedYear}`
        : "",
      `Group Size: ${groupSize} people`,
      message ? `` : "",
      message ? `Message: ${message}` : "",
    ].filter(Boolean)
    return lines.join("\n")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errors: Record<string, string> = {}
    if (!name.trim()) errors.name = "Please enter your name"
    if (!email.trim()) errors.email = "Please enter your email"
    else if (!/\S+@\S+\.\S+/.test(email)) errors.email = "That email doesn't look right"
    if (!selectedDate) errors.date = "Please pick a date on the calendar"
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }
    setFormErrors({})
    setIsSubmitting(true)
    setSubmitError(null)

    const payload = {
      name,
      email,
      whatsapp,
      tripSlug: selectedTrip?.slug,
      tripName: selectedTrip?.name,
      preferredDate: selectedDate
        ? `${monthNames[selectedMonth]} ${selectedDate}, ${selectedYear}`
        : "",
      groupSize,
      message,
    }

    try {
      // Send email via Resend (don't block WhatsApp handoff if it fails)
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.error || "Email delivery failed")
      }
    } catch (err: any) {
      // Don't stop the flow — still let guest reach owner via WhatsApp
      setSubmitError(
        "Email couldn't be sent, but you can still reach us on WhatsApp with your details pre-filled."
      )
    } finally {
      setIsSubmitting(false)
    }

    // Open WhatsApp with pre-filled message
    const waUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
      buildWhatsAppMessage()
    )}`
    window.open(waUrl, "_blank", "noopener,noreferrer")

    setSubmitSuccess(true)
    setName("")
    setEmail("")
    setWhatsapp("")
    setMessage("")
    setSelectedDate(null)
  }

  return (
    <div className="bg-earth-50 rounded-2xl shadow-xl p-4 md:p-8 w-full border border-earth-100" id="booking-form">
      <div className="grid lg:grid-cols-2 gap-6 md:gap-10">
        {/* ---------- Calendar ---------- */}
        <div>
          <h3 className="font-serif text-xl md:text-2xl font-bold text-earth-800 mb-4">Select Your Dates</h3>

          <div className="flex justify-between items-center mb-4">
            <button onClick={goToPrevMonth} className="p-2 rounded-full hover:bg-earth-200" aria-label="Previous month">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              <Select value={selectedMonth.toString()} onValueChange={(v) => setSelectedMonth(Number.parseInt(v))}>
                <SelectTrigger className="w-[110px] md:w-[140px] text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {monthNames.map((m, i) => (
                    <SelectItem key={m} value={i.toString()}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedYear.toString()} onValueChange={(v) => setSelectedYear(Number.parseInt(v))}>
                <SelectTrigger className="w-[85px] md:w-[100px] text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {yearOptions.map((y) => (
                    <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <button onClick={goToNextMonth} className="p-2 rounded-full hover:bg-earth-200" aria-label="Next month">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-7 mb-2">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <div key={d} className="h-8 flex items-center justify-center text-xs font-medium text-earth-600">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1 mb-4 justify-items-center">{generateCalendarDays()}</div>

          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-earth-600 mb-5">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-white border border-earth-300" /> Available
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-amber-100 border border-amber-300" /> Booked
            </div>
            <div className="flex items-center gap-1.5">
              <div className="relative w-3 h-3 rounded-full bg-white border border-earth-300">
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-emerald-600" />
              </div>{" "}
              Today
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-emerald-600 shadow-sm shadow-emerald-600/40" /> Selected
            </div>
          </div>

          {selectedTrip && (
            <div className="bg-white rounded-xl p-4 border border-earth-100">
              <h4 className="font-semibold text-earth-800 mb-3">Trip Details</h4>
              <div className="space-y-2 text-sm text-earth-700">
                <div className="flex justify-between">
                  <span className="text-earth-500">Trip</span>
                  <span className="font-medium text-right">{selectedTrip.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Duration</span>
                  <span>{selectedTrip.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Difficulty</span>
                  <span>{selectedTrip.difficulty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-earth-500">Group Size</span>
                  <span>{selectedTrip.minPeople}–{selectedTrip.maxPeople} people</span>
                </div>
                {selectedTrip.price > 0 && (
                  <div className="flex justify-between pt-2 border-t border-earth-100">
                    <span className="text-earth-500">Price</span>
                    <span className="font-bold text-earth-900">
                      ${selectedTrip.price} USD
                      {selectedTrip.priceSuffix && (
                        <span className="font-normal text-earth-500 text-xs ml-1">{selectedTrip.priceSuffix}</span>
                      )}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ---------- Form ---------- */}
        <div>
          <h3 className="font-serif text-xl md:text-2xl font-bold text-earth-800 mb-1">Send Your Inquiry</h3>
          <p className="text-sm text-earth-600 mb-5 leading-relaxed">
            When you send, we'll email your request and open WhatsApp so you can chat directly with Khenda.
          </p>

          {submitSuccess ? (
            <div className="bg-moss-100 border border-moss-300 text-moss-800 p-6 rounded-xl text-center">
              <MessageCircle className="h-10 w-10 mx-auto mb-3 text-moss-600" />
              <h4 className="text-lg font-semibold mb-2">Your inquiry is on its way!</h4>
              <p className="text-sm mb-4">
                We've sent your details and opened WhatsApp. If it didn't open, check your pop-up blocker.
              </p>
              <Button onClick={() => setSubmitSuccess(false)} className="bg-moss-600 hover:bg-moss-700 text-white">
                Send Another
              </Button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="trip" className="block text-sm font-medium text-earth-700 mb-1">Trip *</label>
                  <Select value={selectedTripSlug} onValueChange={setSelectedTripSlug}>
                    <SelectTrigger id="trip" className="bg-white"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {trips.map((t) => (
                        <SelectItem key={t._id} value={t.slug}>{t.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label htmlFor="guests" className="block text-sm font-medium text-earth-700 mb-1">Group Size *</label>
                  <Select value={groupSize} onValueChange={setGroupSize}>
                    <SelectTrigger id="guests" className="bg-white"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["1", "2", "3", "4", "5", "6", "7", "8", "10", "12", "15+"].map((n) => (
                        <SelectItem key={n} value={n}>
                          {n} {n === "1" ? "person" : "people"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label htmlFor="preferred-date" className="block text-sm font-medium text-earth-700 mb-1">
                  Preferred Date *
                </label>
                <Input
                  id="preferred-date"
                  value={selectedDate ? `${monthNames[selectedMonth]} ${selectedDate}, ${selectedYear}` : ""}
                  placeholder="Pick a date from the calendar"
                  readOnly
                  className={`bg-white ${formErrors.date ? "border-red-500" : ""}`}
                />
                {formErrors.date && <p className="text-red-500 text-xs mt-1">{formErrors.date}</p>}
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-earth-700 mb-1">Your Name *</label>
                <Input
                  id="name"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (formErrors.name) setFormErrors((p) => ({ ...p, name: "" }))
                  }}
                  className={`bg-white ${formErrors.name ? "border-red-500" : ""}`}
                />
                {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-earth-700 mb-1">Email *</label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (formErrors.email) setFormErrors((p) => ({ ...p, email: "" }))
                    }}
                    className={`bg-white ${formErrors.email ? "border-red-500" : ""}`}
                  />
                  {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-earth-700 mb-1">
                    WhatsApp <span className="text-earth-400 text-xs">(optional)</span>
                  </label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    placeholder="+1 555 123 4567"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="bg-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-earth-700 mb-1">
                  Message <span className="text-earth-400 text-xs">(optional)</span>
                </label>
                <Textarea
                  id="message"
                  placeholder="Anything special to tell us? Dietary needs, experience level, questions..."
                  className="min-h-[110px] bg-white"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {submitError && (
                <div className="bg-amber-50 border border-amber-200 text-amber-900 text-sm p-3 rounded-lg">
                  {submitError}
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-moss-700 hover:bg-moss-800 text-white py-6 text-base font-semibold rounded-xl shadow-md disabled:opacity-60"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <Mail className="w-4 h-4" /> + <MessageCircle className="w-4 h-4" />
                    <span className="ml-1">Send Inquiry &amp; Open WhatsApp</span>
                  </span>
                )}
              </Button>
              <p className="text-xs text-center text-earth-500">
                Sends an email to Khenda and opens WhatsApp with your details already filled in.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
