import Link from "next/link"
import type { Metadata } from "next"
import {
  ArrowRight,
  Mail,
  ShieldCheck,
  MessageCircle,
  Edit3,
  Image as ImageIcon,
  Calendar,
  Users,
} from "lucide-react"
import { getSiteSettings } from "@/sanity/queries"

export const metadata: Metadata = {
  title: "Staff Area · Khenda Adventures",
  description: "Sign in to update the Khenda Adventures website.",
  robots: { index: false, follow: false },
}

export default async function StaffWelcomePage() {
  const settings = await getSiteSettings()
  const whatsapp = settings?.whatsappNumber || "+97517123456"
  const waLink = `https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hi Will — I need help signing in to the Khenda website editor."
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

      {/* Hero */}
      <div className="flex-1 flex items-center justify-center px-5 md:px-8 py-12 md:py-20">
        <div className="w-full max-w-2xl">
          {/* Welcome card */}
          <div className="bg-white rounded-3xl shadow-xl border border-earth-100 p-8 md:p-12 relative overflow-hidden">
            {/* Decorative prayer-flag stripe */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-emerald-500 via-blue-500 to-red-500" />

            <div className="flex justify-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center">
                <ShieldCheck className="w-7 h-7 text-emerald-700" />
              </div>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl font-bold text-earth-900 text-center mb-3">
              Welcome, Khenda team
            </h1>
            <p className="text-earth-600 text-center text-base md:text-lg leading-relaxed mb-8 max-w-md mx-auto">
              This is where you update the website — add new trips, change
              photos, edit guide profiles, and more.
            </p>

            {/* The one big button */}
            <Link
              href="/studio"
              className="group flex items-center justify-center gap-3 w-full bg-emerald-700 hover:bg-emerald-800 text-white text-base md:text-lg font-semibold rounded-2xl px-6 py-5 shadow-lg shadow-emerald-700/20 hover:shadow-emerald-700/30 transition-all hover:-translate-y-0.5"
            >
              Open the editor
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            {/* Plain-language steps */}
            <div className="mt-8 pt-8 border-t border-earth-100">
              <p className="text-[11px] uppercase tracking-[0.2em] text-earth-500 font-medium text-center mb-5">
                First time signing in?
              </p>
              <ol className="space-y-3 text-sm text-earth-700">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-earth-100 text-earth-700 flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  <span className="leading-relaxed pt-0.5">
                    Click the green button above.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-earth-100 text-earth-700 flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  <span className="leading-relaxed pt-0.5">
                    Choose <strong>"Continue with email"</strong> and type the
                    email Will invited you with.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-earth-100 text-earth-700 flex items-center justify-center text-xs font-bold">
                    3
                  </span>
                  <span className="leading-relaxed pt-0.5">
                    Open your email — you'll see a message with a sign-in link.
                    Click that link.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-bold">
                    ✓
                  </span>
                  <span className="leading-relaxed pt-0.5">
                    That's it. You're in. No password to remember.
                  </span>
                </li>
              </ol>

              <p className="text-xs text-earth-500 text-center mt-5 italic">
                Your computer will remember you for 30 days, so most of the
                time you can skip straight to the editor.
              </p>
            </div>
          </div>

          {/* What you can do */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: Edit3, label: "Edit trips" },
              { icon: Users, label: "Manage guides" },
              { icon: ImageIcon, label: "Update photos" },
              { icon: Calendar, label: "Block dates" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="bg-white/60 backdrop-blur-sm border border-earth-100 rounded-xl px-4 py-3 flex items-center gap-2 text-sm text-earth-700"
              >
                <Icon className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span className="leading-tight">{label}</span>
              </div>
            ))}
          </div>

          {/* Help link */}
          <div className="mt-8 text-center">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-earth-600 hover:text-emerald-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Trouble signing in? Message Will on WhatsApp
            </a>
          </div>

          {/* Tiny email line */}
          <p className="mt-4 text-center text-xs text-earth-500">
            <Mail className="w-3 h-3 inline mr-1 -mt-0.5" />
            Or email{" "}
            <a
              href="mailto:willstansill@gmail.com"
              className="underline hover:text-emerald-700"
            >
              willstansill@gmail.com
            </a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-earth-200/60 bg-white/40 py-5">
        <div className="max-w-5xl mx-auto px-5 md:px-8 text-center text-xs text-earth-500">
          <Link href="/" className="hover:text-emerald-700 transition-colors">
            ← Back to public website
          </Link>
        </div>
      </footer>
    </main>
  )
}
