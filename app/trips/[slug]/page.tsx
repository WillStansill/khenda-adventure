import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PortableText } from "@portabletext/react"
import {
  Clock,
  Users,
  Gauge,
  MapPin,
  Check,
  Backpack,
  CalendarDays,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import {
  getTrips,
  getTripBySlug,
  getAnnouncement,
  type Trip,
  type TripType,
} from "@/sanity/queries"
import { imageUrl } from "@/sanity/image"
import TopNav from "@/components/top-nav"

export const revalidate = 60

// Build static params from Sanity (and fallbacks so the route works pre-seed)
export async function generateStaticParams() {
  const trips = await getTrips()
  return trips.map((t) => ({ slug: t.slug }))
}

const TYPE_LABELS: Record<TripType, string> = {
  rafting: "Whitewater Rafting",
  "multi-day": "Multi-Day Expedition",
  fishing: "Fishing",
  camping: "Camping & Lodging",
  custom: "Custom Adventure",
}

const FALLBACK_LONG_DESCRIPTION: Record<string, string> = {
  "royal-manas":
    "Spend the day inside Royal Manas National Park — Bhutan's oldest protected wilderness. Run a chain of Class II–III rapids on the Manas River, drift past dense forest where hornbills call, and lunch at a riverside camp prepared by your guide team. Suitable for adventurous beginners and seasoned paddlers alike.",
  drangme:
    "Three days on the Drangme Chhu — Bhutan's largest river system. Camp on white-sand beaches, listen to elephants in the distance, and run remote rapids accessible only by raft. All gear, meals, and certified guides included. The classic expedition for those who want to disappear into wild Bhutan.",
  mangde:
    "The Mangde Chhu is one of Bhutan's most remote runs. Spend two days deep in primary forest, with a wilderness camp on a quiet bend in the river. Mornings begin with mist rising off the water; nights are quiet enough to hear the trees breathe.",
  "panbang-day":
    "A relaxed half-day float ideal for families, first-timers, and anyone who wants the river without the rapids. Drift past prayer flags, watch for monkeys in the canopy, and learn the stories that make Panbang what it is.",
  fishing:
    "Catch-and-release fishing for the legendary Golden Mahseer in crystal-clear Himalayan rivers. A full day with a local guide who knows every pool, every eddy, and every season. All tackle provided.",
  camping:
    "Comfortable riverside camping with proper beds, hot meals cooked over open fire, and the sound of the river to fall asleep to. Add as many nights as you like — perfect on its own, or as the base for fishing and rafting day trips.",
}

function quickFacts(t: Trip) {
  return [
    { icon: Clock, label: "Duration", value: t.duration },
    { icon: Gauge, label: "Difficulty", value: t.difficulty },
    {
      icon: Users,
      label: "Group size",
      value: `${t.minPeople}–${t.maxPeople} guests`,
    },
    {
      icon: MapPin,
      label: "Departs from",
      value: "Panbang, Bhutan",
    },
  ]
}

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [trip, notice] = await Promise.all([getTripBySlug(slug), getAnnouncement()])
  if (!trip) notFound()

  const heroImage = imageUrl(trip.image, "/images/homepage.jpeg", {
    width: 1800,
    height: 1000,
  })
  const galleryImages = (trip.gallery || []).map((g, i) =>
    imageUrl(g, "/images/homepage.jpeg", { width: 1200, height: 800 })
  )
  const typeLabel = trip.tripType ? TYPE_LABELS[trip.tripType] : "Adventure"

  // All trips for "related" section at the bottom
  const allTrips = await getTrips()
  const related = allTrips
    .filter((t) => t.slug !== trip.slug && (!trip.tripType || t.tripType === trip.tripType))
    .slice(0, 3)

  const longDescriptionFallback = FALLBACK_LONG_DESCRIPTION[trip.slug] || ""

  return (
    <main className="min-h-screen bg-earth-50">
      <TopNav notice={notice} />
      {/* Hero */}
      <section className="relative h-[55vh] md:h-[70vh] min-h-[420px] w-full overflow-hidden">
        <Image
          src={heroImage}
          alt={trip.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />

        {/* Title block */}
        <div className="absolute bottom-0 inset-x-0 p-6 md:p-12 text-white">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-3 text-emerald-300 text-[11px] md:text-xs uppercase tracking-[0.3em] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              {typeLabel}
            </div>
            <h1
              className="font-serif text-3xl md:text-6xl font-bold mb-4 leading-tight max-w-4xl"
              style={{ textShadow: "0 3px 24px rgba(0,0,0,0.55)" }}
            >
              {trip.name}
            </h1>
            <p
              className="text-white text-base md:text-xl max-w-2xl leading-relaxed"
              style={{ textShadow: "0 2px 14px rgba(0,0,0,0.55)" }}
            >
              {trip.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Content + sticky booking sidebar */}
      <section className="py-10 md:py-16 px-4 md:px-8 ">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Quick facts — clean horizontal row, no cramping */}
            <div className="bg-white rounded-2xl border border-earth-100 shadow-sm divide-y md:divide-y-0 md:divide-x divide-earth-100 grid grid-cols-1 md:grid-cols-4 overflow-hidden">
              {quickFacts(trip).map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 p-4 md:p-5"
                >
                  <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] uppercase tracking-wider text-earth-500 leading-none mb-1">
                      {label}
                    </div>
                    <div className="text-sm md:text-base font-semibold text-earth-900 leading-tight">
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Full description */}
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-earth-900 mb-4">
                About this trip
              </h2>
              <div className="prose prose-earth max-w-none text-earth-700 leading-relaxed">
                {trip.longDescription && trip.longDescription.length > 0 ? (
                  <PortableText value={trip.longDescription} />
                ) : (
                  <p className="whitespace-pre-line">
                    {longDescriptionFallback || trip.shortDescription}
                  </p>
                )}
              </div>
            </div>

            {/* Highlights */}
            {trip.highlights && trip.highlights.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-earth-900 mb-4">
                  Trip highlights
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {trip.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 bg-white rounded-xl p-4 border border-earth-100"
                    >
                      <Check className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                      <span className="text-earth-700 text-sm leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Itinerary */}
            {trip.itinerary && trip.itinerary.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-earth-900 mb-4 flex items-center gap-2">
                  <CalendarDays className="w-6 h-6 text-emerald-700" />
                  Day-by-day
                </h2>
                <div className="space-y-4">
                  {trip.itinerary.map((d, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-xl p-5 md:p-6 border border-earth-100 shadow-sm"
                    >
                      <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-emerald-700 font-bold mb-1">
                        {d.day || `Day ${i + 1}`}
                      </div>
                      {d.title && (
                        <h3 className="font-serif text-lg md:text-xl font-semibold text-earth-900 mb-2">
                          {d.title}
                        </h3>
                      )}
                      {d.description && (
                        <p className="text-earth-700 text-sm leading-relaxed">
                          {d.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* What's included + What to bring */}
            {((trip.whatsIncluded && trip.whatsIncluded.length > 0) ||
              (trip.whatToBring && trip.whatToBring.length > 0)) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {trip.whatsIncluded && trip.whatsIncluded.length > 0 && (
                  <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-5 md:p-6">
                    <h3 className="font-serif text-lg md:text-xl font-bold text-emerald-900 mb-3 flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      What's included
                    </h3>
                    <ul className="space-y-2">
                      {trip.whatsIncluded.map((i, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-earth-700 text-sm">
                          <Check className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {trip.whatToBring && trip.whatToBring.length > 0 && (
                  <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-5 md:p-6">
                    <h3 className="font-serif text-lg md:text-xl font-bold text-amber-900 mb-3 flex items-center gap-2">
                      <Backpack className="w-5 h-5" />
                      What to bring
                    </h3>
                    <ul className="space-y-2">
                      {trip.whatToBring.map((i, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-earth-700 text-sm">
                          <Backpack className="w-4 h-4 text-amber-700 mt-0.5 flex-shrink-0" />
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Gallery */}
            {galleryImages.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-earth-900 mb-4">
                  Photos from this trip
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {galleryImages.map((src, i) => (
                    <div
                      key={i}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden bg-earth-100"
                    >
                      <Image
                        src={src}
                        alt={`${trip.name} photo ${i + 1}`}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky sidebar */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-6">
              <div className="bg-white rounded-2xl p-6 border border-earth-100 shadow-lg">
                <div className="mb-5 pb-5 border-b border-earth-100">
                  <div className="flex items-end gap-2 mb-1">
                    <span className="text-3xl md:text-4xl font-bold text-earth-900">
                      ${trip.price}
                    </span>
                    <span className="text-sm text-earth-500 mb-1">USD</span>
                  </div>
                  <div className="text-xs text-earth-500">
                    {trip.priceSuffix || "per person"}
                  </div>
                </div>

                <Link
                  href={`/#booking?trip=${trip.slug}`}
                  className="block w-full text-center bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl px-5 py-4 shadow-md shadow-emerald-700/20 transition-all hover:-translate-y-0.5 mb-3"
                >
                  Book this trip
                </Link>
                <Link
                  href="/#contact"
                  className="block w-full text-center bg-white hover:bg-earth-50 text-earth-800 font-semibold rounded-xl px-5 py-3 border border-earth-200 transition-colors"
                >
                  Ask a question
                </Link>

                <p className="mt-5 text-xs text-earth-500 leading-relaxed text-center">
                  We confirm availability on WhatsApp within hours. No prepayment
                  required to inquire.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related trips */}
      {related.length > 0 && (
        <section className="py-12 md:py-16 px-4 md:px-8  bg-gradient-to-b from-earth-50 to-moss-50/40">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-earth-900 mb-2 text-center">
              Other adventures you might like
            </h2>
            <p className="text-earth-600 text-sm md:text-base text-center mb-8">
              Explore more trips in {typeLabel.toLowerCase()}.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {related.map((r) => {
                const img = imageUrl(r.image, "/images/homepage.jpeg", {
                  width: 600,
                  height: 450,
                })
                return (
                  <Link
                    key={r._id}
                    href={`/trips/${r.slug}`}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 border border-earth-100"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={img}
                        alt={r.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif text-lg font-bold text-earth-900 mb-1 leading-tight">
                        {r.name}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-earth-600">
                        <span>{r.duration}</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                          Details
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
