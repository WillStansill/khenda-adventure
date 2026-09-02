/**
 * One-time content seeder for Khenda Adventures.
 *
 * Loads every trip, guide, testimonial, and the site settings from the
 * fallback data in the components and creates them in the Sanity project.
 * After this runs, /studio is no longer empty — it shows the exact same
 * content the website is rendering, and editing it changes the live site.
 *
 * Usage:
 *   1. In .env.local set:   SANITY_WRITE_TOKEN=<token from sanity.io/manage>
 *   2. Run:                 npm run seed
 *
 * Safe to re-run — anything that already exists in Sanity is left exactly as
 * it is (so the owner's edits are never overwritten). Only missing content
 * is added.
 */

import { createClient } from "@sanity/client"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, "..")

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production"
const token = process.env.SANITY_WRITE_TOKEN

if (!projectId) {
  console.error("\n[seed] Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local\n")
  process.exit(1)
}
if (!token) {
  console.error(
    "\n[seed] Missing SANITY_WRITE_TOKEN in .env.local\n\n" +
      "Get one in 60 seconds:\n" +
      "  1. Go to https://sanity.io/manage\n" +
      "  2. Open the Khenda project\n" +
      "  3. API tab → Tokens → Add API token\n" +
      "  4. Name: seed-script   Permissions: Editor\n" +
      "  5. Copy the token and paste it into .env.local as:\n" +
      "     SANITY_WRITE_TOKEN=skXXXX...\n\n" +
      "Then run `npm run seed` again.\n"
  )
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
})

const uploadedImageCache = new Map()

async function uploadImage(relativePath) {
  if (!relativePath) return null
  if (uploadedImageCache.has(relativePath)) {
    return uploadedImageCache.get(relativePath)
  }

  // Local path under /public
  const clean = relativePath.startsWith("/") ? relativePath.slice(1) : relativePath
  const fullPath = path.join(projectRoot, "public", clean)

  if (!fs.existsSync(fullPath)) {
    console.warn(`  ⚠️  image not found, skipping: ${relativePath}`)
    return null
  }

  const stream = fs.createReadStream(fullPath)
  const asset = await client.assets.upload("image", stream, {
    filename: path.basename(fullPath),
  })

  const ref = {
    _type: "image",
    asset: { _type: "reference", _ref: asset._id },
  }
  uploadedImageCache.set(relativePath, ref)
  return ref
}

// ----------------------------------------------------------------------------
// Trips
// ----------------------------------------------------------------------------
const TRIPS = [
  {
    _id: "trip-royal-manas",
    slug: "royal-manas",
    name: "Royal Manas Rafting",
    tripType: "rafting",
    price: 150,
    duration: "1 day",
    difficulty: "Moderate",
    shortDescription:
      "A thrilling day on pristine waters inside Royal Manas National Park — Bhutan's oldest protected wilderness.",
    image: "/images/royal-manas.jpeg",
    minPeople: 2,
    maxPeople: 8,
    order: 1,
    highlights: [
      "Class II–III rapids inside Royal Manas National Park",
      "Riverside lunch prepared by your guide team",
      "Wildlife spotting — hornbills, langurs, kingfishers",
      "Suitable for adventurous beginners and seasoned paddlers",
    ],
    whatsIncluded: [
      "Certified river guide and safety kayaker",
      "All rafting and safety gear (PFD, helmet, paddle)",
      "Riverside lunch and snacks",
      "Transport from Panbang to put-in",
    ],
    whatToBring: [
      "Quick-dry clothes you don't mind getting wet",
      "Sandals or water shoes with secure straps",
      "Sunscreen and sunglasses with strap",
      "Change of dry clothes for after the trip",
    ],
  },
  {
    _id: "trip-panbang-day",
    slug: "panbang-day",
    name: "Panbang Day Float",
    tripType: "rafting",
    price: 75,
    duration: "Half day",
    difficulty: "Easy",
    shortDescription:
      "A gentle half-day float for families and first-timers — prayer flags, clear water, and local stories.",
    image: "/images/panbang-bridge.jpeg",
    minPeople: 2,
    maxPeople: 12,
    order: 2,
    highlights: [
      "Calm-water float, perfect for families and kids",
      "Local guide shares Panbang's history and folklore",
      "See prayer flags and traditional villages from the river",
    ],
    whatsIncluded: [
      "Certified guide",
      "All safety gear",
      "Riverside refreshments",
    ],
  },
  {
    _id: "trip-drangme",
    slug: "drangme",
    name: "Drangme River Expedition",
    tripType: "multi-day",
    price: 450,
    duration: "3 days",
    difficulty: "Challenging",
    shortDescription:
      "Multi-day river journey along the Drangme Chhu with riverside camping and wildlife under the stars.",
    image: "/images/drangme-chhu-river.png",
    minPeople: 4,
    maxPeople: 10,
    order: 3,
    highlights: [
      "Three days on Bhutan's largest river system",
      "Remote rapids accessible only by raft",
      "Camp on white-sand beaches",
      "All meals cooked fresh at riverside camps",
    ],
    whatsIncluded: [
      "All meals (breakfast, lunch, dinner)",
      "Camping equipment (tents, sleeping pads)",
      "Certified guides and safety kayakers",
      "All rafting and safety gear",
    ],
    whatToBring: [
      "Sleeping bag rated for 5°C nights",
      "Headlamp with spare batteries",
      "Sturdy water shoes and dry clothes for camp",
      "Personal medications",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Panbang to first camp",
        description:
          "Meet at Panbang, gear up, and put in. Run the first set of rapids and arrive at our first riverside camp by late afternoon. Dinner around the fire.",
      },
      {
        day: "Day 2",
        title: "Wild Drangme",
        description:
          "The biggest day on the water. Long stretches of remote river, technical rapids, wildlife spotting. Camp on a sandbar deep in the gorge.",
      },
      {
        day: "Day 3",
        title: "Final run and takeout",
        description:
          "Morning paddle through the last canyon, takeout at the confluence. Transport back to Panbang.",
      },
    ],
  },
  {
    _id: "trip-mangde",
    slug: "mangde",
    name: "Mangde Wilderness",
    tripType: "multi-day",
    price: 320,
    duration: "2 days",
    difficulty: "Moderate-Challenging",
    shortDescription:
      "Remote waters of the Mangde Chhu with an overnight wilderness camp deep in the forest.",
    image: "/images/mangde-chhu-waterfall.png",
    minPeople: 4,
    maxPeople: 8,
    order: 4,
    highlights: [
      "One of Bhutan's most remote river runs",
      "Wilderness camp surrounded by primary forest",
      "Class III–IV rapids for experienced paddlers",
    ],
    whatsIncluded: [
      "All meals and camping gear",
      "Certified guides and safety equipment",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Put-in and forest camp",
        description:
          "Drive to the put-in, paddle into the gorge, and reach our wilderness camp by evening.",
      },
      {
        day: "Day 2",
        title: "The big rapids and takeout",
        description:
          "The technical day. Run the main rapids, lunch on the river, takeout in the afternoon.",
      },
    ],
  },
  {
    _id: "trip-fishing",
    slug: "fishing",
    name: "Golden Mahseer Fishing",
    tripType: "fishing",
    price: 220,
    duration: "1 day",
    difficulty: "Moderate",
    shortDescription:
      "Guided catch-and-release pursuit of the legendary Golden Mahseer in crystal-clear Himalayan rivers.",
    image: "/images/fishing-new1.jpeg",
    minPeople: 1,
    maxPeople: 4,
    order: 5,
    highlights: [
      "Catch-and-release for the Golden Mahseer — Asia's most prized sport fish",
      "Crystal-clear Himalayan waters",
      "Local guide who knows every pool and run",
      "All tackle provided",
    ],
    whatsIncluded: [
      "Rod, reel, and tackle",
      "Local fishing guide",
      "Riverside lunch",
      "Transport to and from fishing spot",
    ],
    whatToBring: [
      "Polarized sunglasses",
      "Sun hat",
      "Wading shoes if you have them (we have spares)",
    ],
  },
  {
    _id: "trip-camping",
    slug: "camping",
    name: "Riverside Wilderness Camping",
    tripType: "camping",
    price: 180,
    priceSuffix: "per person, per night",
    duration: "Flexible",
    difficulty: "Easy",
    shortDescription:
      "Fall asleep to the sound of the river. Comfortable riverside camp with local food and stargazing.",
    image: "/images/riverside-camping1.jpg",
    minPeople: 2,
    maxPeople: 12,
    order: 6,
    highlights: [
      "Proper beds, not just sleeping pads",
      "Local meals cooked fresh over open fire",
      "Use as a basecamp for fishing or rafting day trips",
      "Stargazing far from any city light",
    ],
    whatsIncluded: [
      "Comfortable tents with proper bedding",
      "All meals (breakfast, lunch, dinner)",
      "Hot drinks around the fire",
      "Riverside setting",
    ],
  },
]

// ----------------------------------------------------------------------------
// Guides
// ----------------------------------------------------------------------------
const GUIDES = [
  {
    _id: "guide-ugyen-tshering",
    slug: "ugyen-tshering",
    name: "Ugyen Tshering",
    role: "Founder · Lead Guide",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Khenda.jpg-RXGC3UlEGkpLbuwu1qavT5I8rVML72.jpeg",
    quote:
      "Every river has its own character and story. Let me introduce you to the soul of Bhutan's waterways.",
    bio: "Known locally as Khenda, Ugyen is the founder of Khenda Adventure. A Whitewater Rescue Technician since 2012, he previously chaired the River Guides of Panbang.",
    certifications: ["WRT Certified", "12+ yrs guiding"],
    languages: ["English", "Dzongkha", "Khengkha"],
    order: 1,
  },
  {
    _id: "guide-sangay-dorji",
    slug: "sangay-dorji",
    name: "Sangay Dorji",
    role: "Senior River Guide",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Sangay%20Dorji.jpg-B6tFs1DT2XGAAhYCsg4effb2eSz1M2.jpeg",
    quote:
      "The river doesn't just carry water, it carries stories and life. I'm here to help you discover both.",
    bio: "Trained in Nepal as an internationally certified white-water rescuer. Beyond the river, Sangay is a skilled birder, botanist, and naturalist.",
    certifications: ["IRF Certified", "Naturalist"],
    languages: ["English", "Hindi", "Nepali", "Dzongkha", "Khengkha"],
    order: 2,
  },
  {
    _id: "guide-jamyang-singye",
    slug: "jamyang-singye",
    name: "Jamyang Singye",
    role: "Logistics · Eco-Tourism Lead",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Singye1.jpg-bbcZQ0AXETrRIhPQnvltsunGMoE6Qq.jpeg",
    quote:
      "Bhutan's rivers connect our mountains, valleys, and people. Let me show you their magic.",
    bio: "Known as DODO, a founding member of Khenda Adventure from Bjoka Gewog. Specialist in logistics, ground operations, and community connections.",
    certifications: ["Eco-Tourism Lead", "Founding Member"],
    languages: ["English", "Dzongkha", "Khengkha"],
    order: 3,
  },
  {
    _id: "guide-rinchen-thupjur",
    slug: "rinchen-thupjur",
    name: "Rinchen Thupjur",
    role: "Whitewater Guide",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Rinchen%20Thupjur.jpg-fbAUME1kucgp9iCiXHjeDKNINadNQb.jpeg",
    quote:
      "I've been rafting these waters since childhood. There's no better way to experience Bhutan.",
    bio: "A founding member of Khenda Adventure. Internationally certified rescuer since 2019 and a cornerstone of Bhutan's whitewater community.",
    certifications: ["IRF Certified", "Founding Member"],
    languages: ["English", "Dzongkha", "Sharchop"],
    order: 4,
  },
]

// ----------------------------------------------------------------------------
// Testimonials
// ----------------------------------------------------------------------------
const TESTIMONIALS = [
  {
    _id: "testimonial-tsering",
    name: "Tsering",
    country: "Bhutan",
    countryCode: "bt",
    tripLocation: "Royal Manas",
    photo: "/images/our-experience3.jpeg",
    quote:
      "We rafted Royal Manas during monsoon season — it was epic! Ugyen and his team are legends. As a local, I've seen many tour operators, but Khenda's commitment to our communities sets them apart.",
    mobileQuote:
      "Rafting Royal Manas was epic! Khenda's commitment to local communities truly sets them apart.",
    order: 1,
  },
  {
    _id: "testimonial-binny",
    name: "Binny",
    country: "India",
    countryCode: "in",
    tripLocation: "Fishing",
    photo: "/images/fishing-new1-updated.jpeg",
    quote:
      "Panbang is a beautiful place full of wild flora and fauna. One of the healthiest rivers I have seen so far! The full package for adventure lovers!",
    mobileQuote:
      "Panbang has the healthiest rivers I've seen! Perfect for adventure lovers!",
    order: 2,
  },
  {
    _id: "testimonial-will",
    name: "Will",
    country: "United States",
    countryCode: "us",
    tripLocation: "Drangme River",
    photo: "/images/our-experience2.jpeg",
    quote:
      "The Drangme River expedition exceeded all expectations. The guides' expertise and hospitality made this trip unforgettable. Khenda Adventures delivers an authentic Bhutanese experience.",
    mobileQuote:
      "Drangme River expedition was unforgettable. Authentic Bhutanese experience with expert guides.",
    order: 3,
  },
  {
    _id: "testimonial-christian",
    name: "Christian",
    country: "United States",
    countryCode: "us",
    tripLocation: "Luxury Camping",
    photo: "/images/our-experience4.jpeg",
    quote:
      "The luxury camping experience was incredible. Waking up to misty mountains and pristine rivers while enjoying delicious local cuisine - Khenda Adventures knows how to blend comfort with adventure.",
    mobileQuote:
      "Luxury camping with misty mountains, pristine rivers, and delicious local cuisine.",
    order: 4,
  },
]

// ----------------------------------------------------------------------------
// Site Settings
// ----------------------------------------------------------------------------
const SITE_SETTINGS = {
  _id: "siteSettings",
  _type: "siteSettings",
  // Contact
  whatsappNumber: "97517150141",
  contactEmail: "khendaadventure@gmail.com",
  addressLines: ["Khenda Adventures", "Panbang, Bhutan"],
  operatingSeason: "October to May — closed during monsoon",
  // Home page top
  heroHeadline: "Wild rivers.",
  heroHeadlineAccent: "Royal Manas.",
  heroSubheadline:
    "Locally-led rafting, fishing, and wilderness camping inside Bhutan's oldest national park. Internationally certified guides.",
  heroCtaLabel: "Explore Adventures",
  // Our Story
  storyHeadline: "Our Story",
  storyTagline: "Founded October 2, 2025 — Panbang, Bhutan",
  // Social
  facebookUrl: "https://www.facebook.com/people/Khenda-Adventure/100064622986714/",
  instagramUrl: "https://www.instagram.com/khenda_adventure",
  tiktokUrl: "https://www.tiktok.com/@khenda_adventure",
  youtubeUrl: "https://www.youtube.com/@ugyenkhenda",
}

// ----------------------------------------------------------------------------
// Notice banner (off by default — the owner switches it on when needed)
// ----------------------------------------------------------------------------
const ANNOUNCEMENT = {
  _id: "announcement",
  _type: "announcement",
  enabled: false,
  message: "Now taking bookings for the October season — message us on WhatsApp.",
  tone: "good",
  linkLabel: "Book now",
  linkUrl: "#booking",
}

// ----------------------------------------------------------------------------
// Questions & answers
// ----------------------------------------------------------------------------
const FAQS = [
  {
    _id: "faq-experience",
    question: "Do I need rafting experience?",
    answer:
      "No. Most of our guests are first-timers. Your guide gives a full safety briefing before you get on the water, and we match the trip to your group's comfort level.",
    order: 1,
  },
  {
    _id: "faq-swim",
    question: "Do I need to know how to swim?",
    answer:
      "Being comfortable in water helps, but strong swimming isn't required. Everyone wears a life jacket and helmet, and a safety kayaker travels with every trip.",
    order: 2,
  },
  {
    _id: "faq-season",
    question: "When is the best time to come?",
    answer:
      "October to May is the main season — clear skies, warm days, and good river levels. We pause most trips during the monsoon (roughly June to September).",
    order: 3,
  },
  {
    _id: "faq-bring",
    question: "What should I bring?",
    answer:
      "Quick-dry clothes, sandals or water shoes with a strap, sunscreen, and a change of dry clothes. We provide all rafting and safety gear.",
    order: 4,
  },
  {
    _id: "faq-children",
    question: "Can children join?",
    answer:
      "Yes on our easier trips like the Panbang Day Float, usually from about age 8. Message us with ages and we'll recommend the right trip.",
    order: 5,
  },
  {
    _id: "faq-payment",
    question: "How do I book and pay?",
    answer:
      "Send an inquiry through the booking form or WhatsApp. We confirm availability within a few hours and arrange payment directly with you — no prepayment is needed to ask.",
    order: 6,
  },
]

// ----------------------------------------------------------------------------
// Run
// ----------------------------------------------------------------------------

async function downloadImageToTemp(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed to download ${url}: ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  return buf
}

async function uploadRemoteImage(url) {
  if (uploadedImageCache.has(url)) return uploadedImageCache.get(url)
  const buf = await downloadImageToTemp(url)
  const asset = await client.assets.upload("image", buf, {
    filename: path.basename(new URL(url).pathname),
  })
  const ref = {
    _type: "image",
    asset: { _type: "reference", _ref: asset._id },
  }
  uploadedImageCache.set(url, ref)
  return ref
}

async function imageRef(pathOrUrl) {
  if (!pathOrUrl) return null
  if (pathOrUrl.startsWith("http")) return uploadRemoteImage(pathOrUrl)
  return uploadImage(pathOrUrl)
}

/** True if a document with this id already exists (published or draft). */
async function exists(id) {
  const [pub, draft] = await Promise.all([
    client.getDocument(id),
    client.getDocument(`drafts.${id}`),
  ])
  return Boolean(pub || draft)
}

async function seedTrips() {
  console.log("\nSeeding trips...")
  for (const t of TRIPS) {
    process.stdout.write(`  • ${t.name} ... `)
    if (await exists(t._id)) {
      console.log("already there, left as is")
      continue
    }
    const image = await imageRef(t.image)
    const doc = {
      _id: t._id,
      _type: "trip",
      name: t.name,
      slug: { _type: "slug", current: t.slug },
      tripType: t.tripType,
      price: t.price,
      priceSuffix: t.priceSuffix || "per person",
      duration: t.duration,
      difficulty: t.difficulty,
      shortDescription: t.shortDescription,
      image,
      minPeople: t.minPeople,
      maxPeople: t.maxPeople,
      highlights: t.highlights || [],
      whatsIncluded: t.whatsIncluded || [],
      whatToBring: t.whatToBring || [],
      itinerary: (t.itinerary || []).map((d, i) => ({
        _key: `day-${i}`,
        ...d,
      })),
      order: t.order,
      featured: true,
    }
    await client.createIfNotExists(doc)
    console.log("✓")
  }
}

async function seedGuides() {
  console.log("\nSeeding guides...")
  for (const g of GUIDES) {
    process.stdout.write(`  • ${g.name} ... `)
    if (await exists(g._id)) {
      console.log("already there, left as is")
      continue
    }
    const photo = await imageRef(g.image)
    const doc = {
      _id: g._id,
      _type: "guide",
      name: g.name,
      slug: { _type: "slug", current: g.slug },
      role: g.role,
      photo,
      quote: g.quote,
      bio: g.bio,
      certifications: g.certifications,
      languages: g.languages,
      order: g.order,
      active: true,
    }
    await client.createIfNotExists(doc)
    console.log("✓")
  }
}

async function seedTestimonials() {
  console.log("\nSeeding guest reviews...")
  for (const t of TESTIMONIALS) {
    process.stdout.write(`  • ${t.name} (${t.country}) ... `)
    if (await exists(t._id)) {
      console.log("already there, left as is")
      continue
    }
    const photo = await imageRef(t.photo)
    const doc = {
      _id: t._id,
      _type: "testimonial",
      name: t.name,
      country: t.country,
      countryCode: t.countryCode,
      tripLocation: t.tripLocation,
      photo,
      quote: t.quote,
      mobileQuote: t.mobileQuote,
      order: t.order,
      active: true,
    }
    await client.createIfNotExists(doc)
    console.log("✓")
  }
}

async function seedSiteSettings() {
  console.log("\nSeeding website info & contact...")
  // Merge, don't replace — keeps any photos/text the owner has already added.
  await client.createIfNotExists(SITE_SETTINGS)
  const { _id, _type, ...fields } = SITE_SETTINGS
  await client.patch(_id).setIfMissing(fields).commit()
  console.log("  ✓ Website info & contact")
}

async function seedAnnouncement() {
  console.log("\nSeeding notice banner (switched off)...")
  await client.createIfNotExists(ANNOUNCEMENT)
  console.log("  ✓ Notice banner")
}

async function seedFaqs() {
  console.log("\nSeeding questions & answers...")
  for (const f of FAQS) {
    process.stdout.write(`  • ${f.question} ... `)
    await client.createIfNotExists({ _type: "faq", active: true, ...f })
    console.log("✓")
  }
}

async function main() {
  console.log("Khenda Adventures — Sanity seed")
  console.log(`Project: ${projectId}    Dataset: ${dataset}`)

  try {
    await seedTrips()
    await seedGuides()
    await seedTestimonials()
    await seedFaqs()
    await seedAnnouncement()
    await seedSiteSettings()
    console.log("\n✅ Done. Refresh /studio and you'll see every trip, guide, review, and FAQ.\n")
  } catch (err) {
    console.error("\n❌ Seed failed:\n", err)
    process.exit(1)
  }
}

main()
