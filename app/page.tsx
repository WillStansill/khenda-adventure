import Link from "next/link"
import Image from "next/image"
import { MapPin, Mail, Phone, Facebook, Instagram, Youtube, Lock } from "lucide-react"
import { TikTok } from "@/components/icons/tiktok-icon"
import HeroSection from "@/components/hero"
import TopNav from "@/components/top-nav"
import TrustBand from "@/components/trust-band"
import OurStory from "@/components/our-story"
import AdventuresSection from "@/components/adventures-section"
import GuideCarousel from "@/components/guide-carousel"
import TestimonialCarousel from "@/components/testimonial-carousel"
import BookingCalendar from "@/components/booking-calendar"
import PanbangStory from "@/components/panbang-story"
import BhutanWildernessExperience from "@/components/bhutan-wilderness-experience"
import FaqSection from "@/components/faq-section"
import {
  getTrips,
  getGuides,
  getTestimonials,
  getBookedDates,
  getSiteSettings,
  getFaqs,
  getAnnouncement,
} from "@/sanity/queries"

export const revalidate = 60

export default async function Home() {
  const [trips, guides, testimonials, bookedDates, settings, faqs, notice] = await Promise.all([
    getTrips(),
    getGuides(),
    getTestimonials(),
    getBookedDates(),
    getSiteSettings(),
    getFaqs(),
    getAnnouncement(),
  ])

  const whatsappNumber = settings?.whatsappNumber || "97517150141"
  const contactEmail = settings?.contactEmail || "khendaadventure@gmail.com"
  const addressLines = settings?.addressLines?.length
    ? settings.addressLines
    : ["Khenda Adventures", "Panbang, Bhutan"]
  const facebook = settings?.facebookUrl || "https://www.facebook.com/people/Khenda-Adventure/100064622986714/"
  const instagram = settings?.instagramUrl || "https://www.instagram.com/khenda_adventure"
  const tiktok = settings?.tiktokUrl || "https://www.tiktok.com/@khenda_adventure"
  const youtube = settings?.youtubeUrl || "https://www.youtube.com/@ugyenkhenda"

  return (
    <main className="min-h-screen relative">
      <TopNav notice={notice} />
      <HeroSection settings={settings} />

      <TrustBand />

      <AdventuresSection trips={trips} />

      <OurStory settings={settings} />

      <BhutanWildernessExperience wildernessStats={settings?.wildernessStats} />

      <PanbangStory />

      <section
        id="guides"
        className="py-14 md:py-20 px-4 md:px-8 relative z-10 scroll-mt-16 bg-gradient-to-b from-moss-50 via-moss-100/60 to-moss-50 overflow-hidden"
      >
        <div className="pointer-events-none absolute top-10 right-10 w-[380px] h-[380px] rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full bg-clay-200/25 blur-3xl" />
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-6 md:mb-8">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-moss-400" />
              <span className="uppercase tracking-[0.2em] text-xs font-semibold text-moss-700">
                Your Team
              </span>
              <span className="h-px w-8 bg-moss-400" />
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-moss-900">
              Meet Your Guides
            </h2>
          </div>
          <GuideCarousel guides={guides} defaultSupportLink={settings?.supportLink} />
        </div>
      </section>

      <section id="experiences" className="relative z-10 bg-gradient-to-b from-earth-50 to-earth-100/70 scroll-mt-16">
        <TestimonialCarousel testimonials={testimonials} />
      </section>

      <FaqSection faqs={faqs} whatsappNumber={whatsappNumber} />

      <section
        id="booking"
        className="py-14 md:py-20 px-4 md:px-8 relative z-10 scroll-mt-16 bg-gradient-to-br from-clay-100 via-earth-100 to-emerald-50/40 overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-20 right-1/4 w-[420px] h-[420px] rounded-full bg-emerald-200/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 w-[440px] h-[440px] rounded-full bg-clay-300/25 blur-3xl" />
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6 md:mb-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-clay-500" />
              <span className="uppercase tracking-[0.2em] text-xs font-semibold text-clay-700">
                Plan Your Journey
              </span>
              <span className="h-px w-8 bg-clay-500" />
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-clay-900 mb-3">
              Book Your Adventure
            </h2>
            <p className="text-clay-700 max-w-2xl mx-auto text-sm md:text-base">
              Pick a date, choose your trip, and we'll confirm availability on WhatsApp within hours.
            </p>
          </div>
          <BookingCalendar
            trips={trips}
            bookedDates={bookedDates}
            whatsappNumber={whatsappNumber}
          />
        </div>
      </section>

      <section
        id="contact"
        className="py-16 md:py-24 px-4 md:px-8 relative z-10 scroll-mt-16 bg-gradient-to-br from-moss-900 via-emerald-900 to-moss-800 overflow-hidden"
      >
        {/* animated blurred blobs */}
        <div className="pointer-events-none absolute -top-32 -left-20 w-[520px] h-[520px] rounded-full bg-emerald-500/25 blur-3xl animate-pulse" style={{ animationDuration: "8s" }} />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full bg-clay-400/20 blur-3xl animate-pulse" style={{ animationDuration: "10s" }} />
        <div className="pointer-events-none absolute top-1/3 right-1/4 w-[320px] h-[320px] rounded-full bg-amber-300/10 blur-3xl" />

        {/* Prayer-flag strip at top */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-500 via-yellow-400 via-emerald-500 via-blue-500 to-white opacity-70" />

        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-emerald-300" />
              <span className="uppercase tracking-[0.25em] text-[11px] md:text-xs font-semibold text-emerald-300">Get In Touch</span>
              <span className="h-px w-8 bg-emerald-300" />
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white">
              Let's plan your adventure
            </h2>
            <p className="mt-3 text-emerald-100/80 text-sm md:text-base max-w-2xl mx-auto">
              WhatsApp is fastest — we usually reply within a few hours.
              Or drop us an email and we'll get back to you the same day.
            </p>
          </div>

          {/* Primary CTA — WhatsApp pulse card */}
          <div className="grid md:grid-cols-5 gap-4 md:gap-6 mb-6">
            <a
              href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="md:col-span-3 group relative overflow-hidden bg-emerald-500 hover:bg-emerald-400 rounded-2xl p-6 md:p-7 flex items-center gap-5 transition-all hover:scale-[1.01] shadow-xl shadow-emerald-900/40"
            >
              <span className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors" />
              <span className="absolute right-6 top-6 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
              </span>
              <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex-shrink-0">
                <Phone className="h-7 w-7 text-white" />
              </div>
              <div className="relative">
                <div className="text-xs uppercase tracking-[0.2em] text-emerald-100 font-semibold mb-1">
                  WhatsApp — fastest reply
                </div>
                <div className="text-white text-lg md:text-xl font-semibold">
                  +{whatsappNumber}
                </div>
                <div className="text-emerald-50/90 text-xs md:text-sm mt-1">
                  Tap to chat with Khenda directly
                </div>
              </div>
            </a>

            <a
              href={`mailto:${contactEmail}`}
              className="md:col-span-2 group relative overflow-hidden bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/15 rounded-2xl p-6 md:p-7 flex items-center gap-4 transition-all hover:scale-[1.01]"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/15 flex-shrink-0">
                <Mail className="h-6 w-6 text-emerald-200" />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-[0.2em] text-emerald-200 font-semibold mb-1">
                  Email
                </div>
                <div className="text-white text-sm md:text-base font-medium truncate">
                  {contactEmail}
                </div>
              </div>
            </a>
          </div>

          {/* Location + Map + Socials */}
          <div className="grid md:grid-cols-5 gap-4 md:gap-6">
            {/* Location card */}
            <div className="md:col-span-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 md:p-7 flex flex-col">
              <div className="flex items-start gap-3 mb-5">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/20 flex-shrink-0">
                  <MapPin className="h-5 w-5 text-emerald-200" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-emerald-200 font-semibold mb-1">
                    Where to find us
                  </div>
                  {addressLines.map((line, i) => (
                    <p key={i} className="text-white text-sm md:text-base leading-snug">{line}</p>
                  ))}
                  {settings?.operatingSeason && (
                    <p className="mt-3 text-emerald-200 text-xs md:text-sm leading-snug">
                      <span className="uppercase tracking-[0.15em] text-[10px] font-semibold text-emerald-300/90 block mb-0.5">
                        Season
                      </span>
                      {settings.operatingSeason}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-auto pt-5 border-t border-white/10">
                <div className="text-[11px] uppercase tracking-[0.2em] text-emerald-200/80 font-semibold mb-3">
                  Follow the journey
                </div>
                <div className="flex flex-wrap gap-2">
                  {facebook && (
                    <a href={facebook} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-500/30 text-white transition-all hover:scale-110"
                      aria-label="Facebook"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                  )}
                  {instagram && (
                    <a href={instagram} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-500/30 text-white transition-all hover:scale-110"
                      aria-label="Instagram"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                  {tiktok && (
                    <a href={tiktok} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-500/30 text-white transition-all hover:scale-110"
                      aria-label="TikTok"
                    >
                      <TikTok className="h-4 w-4" />
                    </a>
                  )}
                  {youtube && (
                    <a href={youtube} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-500/30 text-white transition-all hover:scale-110"
                      aria-label="YouTube"
                    >
                      <Youtube className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="md:col-span-3 relative h-72 md:h-auto md:min-h-[300px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14238.73408772072!2d90.96174390138809!3d26.850016526949855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3759410dd2785fbd%3A0x55993eac67cbd92!2sPanbang%20Town%2C%20Bhutan!5e0!3m2!1sen!2sus!4v1745334221444!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map of Panbang, Bhutan"
                className="grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="pointer-events-none absolute top-4 left-4 bg-white/95 backdrop-blur rounded-lg px-3 py-2 shadow-lg flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600" />
                </span>
                <span className="text-earth-900 text-xs font-semibold">Panbang, Bhutan</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-earth-900 text-earth-100 py-8 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <div className="font-serif text-xl md:text-2xl font-bold">Khenda Adventures</div>
            <nav className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm">
              <Link href="#about" className="hover:text-moss-300 transition-colors">About</Link>
              <Link href="#adventures" className="hover:text-moss-300 transition-colors">Adventures</Link>
              <Link href="#guides" className="hover:text-moss-300 transition-colors">Guides</Link>
              <Link href="#booking" className="hover:text-moss-300 transition-colors">Book Now</Link>
              <Link href="#contact" className="hover:text-moss-300 transition-colors">Contact</Link>
            </nav>
          </div>

          <div className="border-t border-earth-700 pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex gap-4 order-2 md:order-1">
                {facebook && (
                  <a href={facebook} target="_blank" rel="noopener noreferrer" className="hover:text-moss-300 transition-colors" aria-label="Facebook">
                    <Facebook className="h-5 w-5" />
                  </a>
                )}
                {instagram && (
                  <a href={instagram} target="_blank" rel="noopener noreferrer" className="hover:text-moss-300 transition-colors" aria-label="Instagram">
                    <Instagram className="h-5 w-5" />
                  </a>
                )}
                {tiktok && (
                  <a href={tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-moss-300 transition-colors" aria-label="TikTok">
                    <TikTok className="h-5 w-5" />
                  </a>
                )}
                {youtube && (
                  <a href={youtube} target="_blank" rel="noopener noreferrer" className="hover:text-moss-300 transition-colors" aria-label="YouTube">
                    <Youtube className="h-5 w-5" />
                  </a>
                )}
              </div>

              <div className="order-1 md:order-2 flex flex-col items-center text-center">
                <span className="text-xs uppercase tracking-[0.2em] text-earth-400 mb-2">
                  Built by Will Stansill
                </span>
                <a
                  href="https://v0-web-developer-portfolio-sandy.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block group transition-all duration-300 hover:scale-105"
                  aria-label="Visit Will Stansill's Portfolio — Digital Nomad Development"
                >
                  <Image
                    src="/images/digital-nomad-development-logo.png"
                    alt="Digital Nomad Development"
                    width={240}
                    height={160}
                    className="w-[180px] md:w-[220px] h-auto filter brightness-90 group-hover:brightness-100 transition-all duration-300"
                  />
                </a>
              </div>

              <div className="order-3 text-xs text-earth-400 md:w-[140px] text-center md:text-right">
                © {new Date().getFullYear()}<br />Panbang, Bhutan
                <br />
                <Link
                  href="/staff"
                  className="inline-flex items-center gap-1 mt-2 text-earth-500 hover:text-emerald-300 transition-colors"
                  aria-label="Staff sign-in area"
                >
                  <Lock className="h-3 w-3" />
                  Staff
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </main>
  )
}
