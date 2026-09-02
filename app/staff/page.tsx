import Link from "next/link"
import type { Metadata } from "next"
import {
  ArrowRight,
  Mail,
  ShieldCheck,
  MessageCircle,
  PlusCircle,
  Tag,
  CalendarX,
  Users,
  Star,
  Megaphone,
  Phone,
  HelpCircle,
  BookOpen,
  ExternalLink,
} from "lucide-react"
import { getSiteSettings } from "@/sanity/queries"

export const metadata: Metadata = {
  title: "Staff Area · Khenda Adventures",
  description: "Update the Khenda Adventures website.",
  robots: { index: false, follow: false },
}

const STUDIO = "/studio"

/** Big task cards — each one deep-links straight to the right screen in the editor. */
const TASKS = [
  {
    icon: Tag,
    title: "Change a price",
    body: "Open a trip, change the number, press Publish.",
    href: `${STUDIO}/structure/trip`,
    tone: "emerald",
  },
  {
    icon: PlusCircle,
    title: "Add a new trip",
    body: "Name, price, a photo, a few sentences. Done.",
    href: `${STUDIO}/intent/create/type=trip/`,
    tone: "emerald",
  },
  {
    icon: CalendarX,
    title: "Block dates on the calendar",
    body: "Mark days as booked so guests can't pick them.",
    href: `${STUDIO}/intent/create/type=bookedDate/`,
    tone: "amber",
  },
  {
    icon: Megaphone,
    title: "Put a notice on the website",
    body: "Closed for monsoon? Special offer? Say it at the top of every page.",
    href: `${STUDIO}/structure/announcement`,
    tone: "sky",
  },
  {
    icon: Users,
    title: "Add or change a guide",
    body: "Photos, bios, languages, certifications.",
    href: `${STUDIO}/structure/guide`,
    tone: "moss",
  },
  {
    icon: Star,
    title: "Add a guest review",
    body: "Their name, country, what they said, a photo.",
    href: `${STUDIO}/intent/create/type=testimonial/`,
    tone: "moss",
  },
  {
    icon: Phone,
    title: "Update WhatsApp, email, or address",
    body: "Changes the whole website, including the booking form.",
    href: `${STUDIO}/structure/siteSettings`,
    tone: "earth",
  },
  {
    icon: BookOpen,
    title: "Edit questions & answers",
    body: "The FAQ guests read before they book.",
    href: `${STUDIO}/structure/faq`,
    tone: "earth",
  },
] as const

const TONE: Record<(typeof TASKS)[number]["tone"], { bg: string; icon: string; ring: string }> = {
  emerald: { bg: "bg-emerald-50", icon: "text-emerald-700", ring: "hover:border-emerald-300" },
  amber: { bg: "bg-amber-50", icon: "text-amber-700", ring: "hover:border-amber-300" },
  sky: { bg: "bg-sky-50", icon: "text-sky-700", ring: "hover:border-sky-300" },
  moss: { bg: "bg-moss-50", icon: "text-moss-700", ring: "hover:border-moss-300" },
  earth: { bg: "bg-earth-100", icon: "text-earth-700", ring: "hover:border-earth-300" },
}

export default async function StaffWelcomePage() {
  const settings = await getSiteSettings()
  const whatsapp = settings?.whatsappNumber || "97517150141"
  const waLink = `https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hi Will — I need help with the Khenda website editor."
  )}`

  return (
    <main className="min-h-screen bg-gradient-to-br from-earth-50 via-amber-50/30 to-moss-50/40 flex flex-col">
      {/* Top bar */}
      <header className="border-b border-earth-200/60 bg-white/70 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="font-serif text-lg md:text-xl font-bold text-earth-900 hover:text-emerald-700 transition-colors"
          >
            Khenda Adventures
          </Link>
          <span className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-earth-500 font-medium">
            Staff Area
          </span>
        </div>
      </header>

      <div className="flex-1 px-5 md:px-8 py-10 md:py-14">
        <div className="w-full max-w-5xl mx-auto">
          {/* Welcome */}
          <div className="text-center mb-10">
            <div className="inline-flex w-14 h-14 rounded-2xl bg-emerald-100 items-center justify-center mb-4">
              <ShieldCheck className="w-7 h-7 text-emerald-700" />
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-earth-900 mb-3">
              What would you like to do?
            </h1>
            <p className="text-earth-600 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Tap a card. Make your change. Press the green <strong>Publish</strong> button.
              The website updates in about one minute.
            </p>
          </div>

          {/* Task cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {TASKS.map(({ icon: Icon, title, body, href, tone }) => {
              const t = TONE[tone]
              return (
                <Link
                  key={title}
                  href={href}
                  className={`group bg-white rounded-2xl border border-earth-100 shadow-sm hover:shadow-lg ${t.ring} transition-all hover:-translate-y-0.5 p-5 md:p-6 flex items-start gap-4`}
                >
                  <div className={`w-12 h-12 rounded-xl ${t.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${t.icon}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-earth-900 text-base md:text-lg leading-tight mb-1 flex items-center gap-2">
                      {title}
                      <ArrowRight className="w-4 h-4 text-earth-400 group-hover:text-emerald-700 group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-earth-600 text-sm leading-relaxed">{body}</p>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Open the full editor */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href={STUDIO}
              className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-full px-6 py-3 shadow-md shadow-emerald-700/20 transition-all hover:-translate-y-0.5"
            >
              Open the full editor
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`${STUDIO}/structure/help`}
              className="inline-flex items-center gap-2 text-earth-700 hover:text-emerald-700 font-medium px-4 py-3 transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              Read the how-to guide
            </Link>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-earth-700 hover:text-emerald-700 font-medium px-4 py-3 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              See the live website
            </a>
          </div>

          {/* First-time sign-in */}
          <details className="mt-12 bg-white/70 backdrop-blur-sm border border-earth-100 rounded-2xl">
            <summary className="cursor-pointer select-none px-6 py-4 font-semibold text-earth-800 flex items-center justify-between">
              First time here? How to sign in
              <span className="text-xs font-normal text-earth-500">tap to open</span>
            </summary>
            <div className="px-6 pb-6">
              <ol className="space-y-3 text-sm text-earth-700">
                {[
                  "Tap any card above.",
                  'On the sign-in screen choose "Continue with email" and type the email Will invited you with.',
                  "Open your email — there is a message with a sign-in link. Tap it.",
                  "You're in. No password to remember. Your device stays signed in for about a month.",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-earth-100 text-earth-700 flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="text-xs text-earth-500 mt-4 italic">
                Always use the same sign-in method. If you signed in with email the first time,
                use email every time.
              </p>
            </div>
          </details>

          {/* Help */}
          <div className="mt-8 text-center space-y-2">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-earth-600 hover:text-emerald-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Stuck? Message Will on WhatsApp
            </a>
            <p className="text-xs text-earth-500">
              <Mail className="w-3 h-3 inline mr-1 -mt-0.5" />
              Or email{" "}
              <a href="mailto:willstansill@gmail.com" className="underline hover:text-emerald-700">
                willstansill@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>

      <footer className="border-t border-earth-200/60 bg-white/40 py-5">
        <div className="max-w-5xl mx-auto px-5 md:px-8 text-center text-xs text-earth-500">
          <Link href="/" className="hover:text-emerald-700 transition-colors">
            ← Back to the public website
          </Link>
        </div>
      </footer>
    </main>
  )
}
