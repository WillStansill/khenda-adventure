import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ChevronLeft,
  Award,
  Languages as LanguagesIcon,
  MapPin,
  Calendar,
  Quote,
} from "lucide-react"
import { getGuideBySlug, getGuides } from "@/sanity/queries"
import { imageUrl } from "@/sanity/image"
import GuideTipButton from "./tip-button"

export const revalidate = 60

// ----- Fallback (seed) data — used if Sanity is empty -----
type FallbackGuide = {
  id: string
  name: string
  role: string
  images: string[]
  needsCropping: boolean
  quote: string
  bio: string
  age?: number
  homeVillage?: string
  languages: string[]
  certifications: string[]
}

const FALLBACK_GUIDES: FallbackGuide[] = [
  {
    id: "ugyen-tshering",
    name: "Ugyen Tshering",
    role: "Founder · Lead Guide",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Khenda.jpg-RXGC3UlEGkpLbuwu1qavT5I8rVML72.jpeg",
    ],
    needsCropping: false,
    quote:
      "Every river has its own character and story. Let me introduce you to the soul of Bhutan's waterways.",
    bio: "Known locally as Khenda, Ugyen is the 41-year-old founder of Khenda Adventure, launched in September 2024. A certified Whitewater Rescue Technician since 2012, he previously served as Chairman of the River Guides of Panbang. Through Khenda Adventure, he offers immersive ecotourism packages including rafting, birding, wildlife watching, and riverside camping, while maintaining strong cross-border ties with Indian communities in Assam.",
    age: 41,
    homeVillage: "Panbang, Bhutan",
    languages: ["English", "Dzongkha", "Hindi", "Assamese"],
    certifications: [
      "Whitewater Rescue Technician (since 2012)",
      "Wilderness First Responder",
    ],
  },
  {
    id: "sangay-dorji",
    name: "Sangay Dorji",
    role: "Senior River Guide",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Sangay%20Dorji.jpg-B6tFs1DT2XGAAhYCsg4effb2eSz1M2.jpeg",
    ],
    needsCropping: true,
    quote:
      "The river doesn't just carry water, it carries stories and life. I'm here to help you discover both.",
    bio: "Aged 29, from Dophu village in Panbang Dungkhag, Sangay is an internationally certified white-water rescuer trained in Nepal. Beyond river guiding, he's skilled in birding, butterfly and plant identification, mammalogy, handicrafts, and more. Fluent in multiple languages, he effortlessly connects with guests from diverse backgrounds, enhancing their understanding of Bhutan's rich natural and cultural heritage.",
    age: 29,
    homeVillage: "Dophu, Panbang Dungkhag",
    languages: ["English", "Hindi", "Nepali", "Dzongkha", "Khengkha", "Sharchop"],
    certifications: [
      "International White-water Rescue Technician",
      "First Aid & CPR",
    ],
  },
  {
    id: "jamyang-singye",
    name: "Jamyang Singye",
    role: "Logistics · Eco-Tourism Lead",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Singye1.jpg-bbcZQ0AXETrRIhPQnvltsunGMoE6Qq.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Jamyang%20Singye.jpg-xGz9q5gSwZln7pITaFdepiFZudWv19.jpeg",
    ],
    needsCropping: true,
    quote:
      "Bhutan's rivers connect our mountains, valleys, and people. Let me show you their magic.",
    bio: "Popularly known as DODO, Jamyang is a 26-year-old eco-tourism enthusiast from Bjoka Gewog. As a founding member of Khenda Adventure, he excels in logistics and on-ground operations. A trained river guide focusing on Bhutan's Manas, Drangme Chhu, and Mangde Chhu rivers, DODO specializes in birdwatching, nature interpretation, and cultural storytelling, actively promoting community-based ecotourism and empowerment of local youth.",
    age: 26,
    homeVillage: "Bjoka Gewog",
    languages: ["English", "Dzongkha", "Khengkha"],
    certifications: ["River Guide Training", "Wilderness First Aid"],
  },
  {
    id: "rinchen-thupjur",
    name: "Rinchen Thupjur",
    role: "Whitewater Guide",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Rinchen%20Thupjur.jpg-fbAUME1kucgp9iCiXHjeDKNINadNQb.jpeg",
    ],
    needsCropping: false,
    quote:
      "I've been rafting these waters since childhood. There's no better way to experience Bhutan.",
    bio: "Rinchen, 26, is a dynamic Bhutanese adventure leader and a founding member of Khenda Adventure. Certified as an international rescuer in 2019, he has since become a cornerstone of Bhutan's whitewater community. His expertise in rafting and kayaking has positioned him as the main focal point for Khenda Adventure's rafting department, with leadership recognized for its reliability, safety-first mindset, and ability to inspire.",
    age: 26,
    homeVillage: "Panbang, Bhutan",
    languages: ["English", "Dzongkha", "Khengkha"],
    certifications: ["International Rescuer (since 2019)", "Swift Water Rescue"],
  },
]

type NormalizedGuide = {
  name: string
  role: string
  heroImage: string
  needsCropping: boolean
  extraImages: string[]
  quote: string
  bio: string
  age?: number
  homeVillage?: string
  languages: string[]
  certifications: string[]
}

async function loadGuide(idOrSlug: string): Promise<NormalizedGuide | null> {
  // 1. Try Sanity by slug
  const sanity = await getGuideBySlug(idOrSlug)
  if (sanity) {
    return {
      name: sanity.name,
      role: sanity.role || "River Guide",
      heroImage: imageUrl(sanity.photo, "/images/guide-photo.jpeg", {
        width: 1600,
        height: 1000,
      }),
      needsCropping: false,
      extraImages: (sanity.extraPhotos || []).map((p) =>
        imageUrl(p, "/images/guide-photo.jpeg", { width: 1200, height: 900 })
      ),
      quote: sanity.quote,
      bio: sanity.bio,
      age: sanity.age,
      homeVillage: sanity.homeVillage,
      languages: sanity.languages || [],
      certifications: sanity.certifications || [],
    }
  }

  // 2. Try Sanity by _id (older links)
  try {
    const all = await getGuides()
    const match = all.find((g) => g._id === idOrSlug || g.slug === idOrSlug)
    if (match) {
      return {
        name: match.name,
        role: match.role || "River Guide",
        heroImage: imageUrl(match.photo, "/images/guide-photo.jpeg", {
          width: 1600,
          height: 1000,
        }),
        needsCropping: false,
        extraImages: (match.extraPhotos || []).map((p) =>
          imageUrl(p, "/images/guide-photo.jpeg", { width: 1200, height: 900 })
        ),
        quote: match.quote,
        bio: match.bio,
        age: match.age,
        homeVillage: match.homeVillage,
        languages: match.languages || [],
        certifications: match.certifications || [],
      }
    }
  } catch {}

  // 3. Fallback seed
  const fb = FALLBACK_GUIDES.find((g) => g.id === idOrSlug)
  if (!fb) return null
  return {
    name: fb.name,
    role: fb.role,
    heroImage: fb.images[0],
    needsCropping: fb.needsCropping,
    extraImages: fb.images.slice(1),
    quote: fb.quote,
    bio: fb.bio,
    age: fb.age,
    homeVillage: fb.homeVillage,
    languages: fb.languages,
    certifications: fb.certifications,
  }
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const guide = await loadGuide(id)

  if (!guide) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-earth-50">
      {/* ---------- Hero ---------- */}
      <section className="relative h-[55vh] min-h-[420px] md:h-[65vh] md:min-h-[520px] w-full overflow-hidden">
        {guide.needsCropping ? (
          <div className="absolute inset-0">
            <div className="absolute inset-0" style={{ height: "143%", top: 0 }}>
              <Image
                src={guide.heroImage}
                alt={`${guide.name}, ${guide.role}`}
                fill
                priority
                className="object-cover object-top"
                sizes="100vw"
              />
            </div>
          </div>
        ) : (
          <Image
            src={guide.heroImage}
            alt={`${guide.name}, ${guide.role}`}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}

        {/* Gradient wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

        {/* Back link */}
        <div className="relative z-10 pt-6 px-4 md:px-10">
          <Link
            href="/#guides"
            className="inline-flex items-center gap-1.5 text-sm text-white/85 hover:text-white bg-white/10 hover:bg-white/15 backdrop-blur-sm rounded-full pl-2 pr-3.5 py-1.5 transition-colors border border-white/20"
          >
            <ChevronLeft className="h-4 w-4" />
            All guides
          </Link>
        </div>

        {/* Hero text */}
        <div className="absolute bottom-0 inset-x-0 z-10 px-4 md:px-10 pb-8 md:pb-14">
          <div className="max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-emerald-300" />
              <span className="uppercase tracking-[0.2em] text-[11px] md:text-xs font-semibold text-emerald-200">
                {guide.role}
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white leading-tight">
              {guide.name}
            </h1>
            {guide.homeVillage && (
              <p className="mt-3 text-white/80 text-sm md:text-base inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {guide.homeVillage}
              </p>
            )}

            {/* Prayer flag strip */}
            <div className="mt-5 h-0.5 w-32 bg-gradient-to-r from-red-500 via-yellow-400 via-emerald-500 via-blue-500 to-white opacity-90" />
          </div>
        </div>
      </section>

      {/* ---------- Body ---------- */}
      <section className="relative px-4 md:px-10 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Pulled-up content card */}
          <div className="bg-white rounded-2xl shadow-xl -mt-12 md:-mt-16 relative z-20 p-6 md:p-10 border border-earth-100">
            {/* Quote */}
            <div className="flex gap-3 md:gap-4 mb-8 md:mb-10 max-w-3xl">
              <Quote className="h-7 w-7 md:h-8 md:w-8 text-emerald-600 flex-shrink-0" />
              <blockquote className="font-serif text-lg md:text-2xl text-earth-800 leading-snug italic">
                {guide.quote}
              </blockquote>
            </div>

            <div className="grid md:grid-cols-3 gap-8 md:gap-10">
              {/* Bio */}
              <div className="md:col-span-2">
                <h2 className="font-serif text-xl md:text-2xl font-bold text-earth-900 mb-3">
                  About {guide.name.split(" ")[0]}
                </h2>
                <p className="text-earth-700 leading-relaxed text-sm md:text-base whitespace-pre-line">
                  {guide.bio}
                </p>

                {guide.extraImages.length > 0 && (
                  <div className="mt-8 grid grid-cols-2 gap-3 md:gap-4">
                    {guide.extraImages.slice(0, 4).map((src, i) => (
                      <div
                        key={i}
                        className="relative aspect-[4/3] rounded-xl overflow-hidden border border-earth-100"
                      >
                        <Image
                          src={src}
                          alt={`${guide.name} — extra photo ${i + 1}`}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 768px) 50vw, 33vw"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Sidebar facts */}
              <aside className="space-y-5">
                {guide.age && (
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-emerald-50 border border-emerald-100 p-2">
                      <Calendar className="h-4 w-4 text-emerald-700" />
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-earth-500 font-semibold mb-0.5">
                        Age
                      </div>
                      <div className="text-earth-800 text-sm">{guide.age}</div>
                    </div>
                  </div>
                )}

                {guide.languages.length > 0 && (
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-emerald-50 border border-emerald-100 p-2">
                      <LanguagesIcon className="h-4 w-4 text-emerald-700" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[11px] uppercase tracking-[0.2em] text-earth-500 font-semibold mb-1.5">
                        Languages
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {guide.languages.map((l) => (
                          <span
                            key={l}
                            className="bg-earth-100 text-earth-800 text-xs px-2 py-0.5 rounded-full"
                          >
                            {l}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {guide.certifications.length > 0 && (
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-emerald-50 border border-emerald-100 p-2">
                      <Award className="h-4 w-4 text-emerald-700" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[11px] uppercase tracking-[0.2em] text-earth-500 font-semibold mb-1.5">
                        Certifications
                      </div>
                      <ul className="space-y-1.5">
                        {guide.certifications.map((c) => (
                          <li
                            key={c}
                            className="text-earth-800 text-sm flex gap-1.5"
                          >
                            <span className="text-emerald-600 mt-1">•</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Tip button */}
                <div className="pt-3 border-t border-earth-100">
                  <GuideTipButton />
                </div>
              </aside>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 md:mt-14 text-center">
            <p className="text-earth-700 mb-4 text-sm md:text-base">
              Ready to ride with {guide.name.split(" ")[0]}?
            </p>
            <Link
              href="/#booking"
              className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-6 py-3 rounded-full shadow-lg shadow-emerald-700/25 transition-all hover:scale-105"
            >
              Book a trip
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
