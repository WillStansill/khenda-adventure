import { groq } from "next-sanity"
import { safeFetch } from "./client"

// ---------- Trips ----------
export type TripType = "rafting" | "multi-day" | "fishing" | "camping" | "custom"

export type TripItineraryDay = {
  day?: string
  title?: string
  description?: string
}

export type Trip = {
  _id: string
  name: string
  slug: string
  tripType?: TripType
  price: number
  priceSuffix?: string
  duration: string
  difficulty: string
  shortDescription: string
  longDescription?: any[]
  image?: any
  gallery?: any[]
  minPeople: number
  maxPeople: number
  highlights?: string[]
  whatsIncluded?: string[]
  whatToBring?: string[]
  itinerary?: TripItineraryDay[]
  order?: number
  featured?: boolean
}

const TRIP_FIELDS = `
  _id,
  name,
  "slug": slug.current,
  tripType,
  price,
  priceSuffix,
  duration,
  difficulty,
  shortDescription,
  longDescription,
  image,
  gallery,
  minPeople,
  maxPeople,
  highlights,
  whatsIncluded,
  whatToBring,
  itinerary,
  order,
  featured
`

const TRIPS_QUERY = groq`
  *[_type == "trip" && featured == true] | order(order asc) {
    ${TRIP_FIELDS}
  }
`

const TRIP_BY_SLUG_QUERY = groq`
  *[_type == "trip" && slug.current == $slug][0] {
    ${TRIP_FIELDS}
  }
`

export async function getTrips(): Promise<Trip[]> {
  return safeFetch<Trip[]>(TRIPS_QUERY, {}, [])
}

export async function getTripBySlug(slug: string): Promise<Trip | null> {
  return safeFetch<Trip | null>(TRIP_BY_SLUG_QUERY, { slug }, null)
}

// ---------- Guides ----------
export type Guide = {
  _id: string
  name: string
  slug: string
  role?: string
  photo?: any
  extraPhotos?: any[]
  quote: string
  bio: string
  age?: number
  homeVillage?: string
  languages?: string[]
  certifications?: string[]
  supportLink?: string
  order?: number
}

const GUIDES_QUERY = groq`
  *[_type == "guide" && active == true] | order(order asc) {
    _id,
    name,
    "slug": slug.current,
    role,
    photo,
    extraPhotos,
    quote,
    bio,
    age,
    homeVillage,
    languages,
    certifications,
    supportLink,
    order
  }
`

export async function getGuides(): Promise<Guide[]> {
  return safeFetch<Guide[]>(GUIDES_QUERY, {}, [])
}

const GUIDE_BY_SLUG_QUERY = groq`
  *[_type == "guide" && active == true && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    role,
    photo,
    extraPhotos,
    quote,
    bio,
    age,
    homeVillage,
    languages,
    certifications,
    supportLink,
    order
  }
`

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  return safeFetch<Guide | null>(GUIDE_BY_SLUG_QUERY, { slug }, null)
}

// ---------- Testimonials ----------
export type Testimonial = {
  _id: string
  name: string
  country: string
  countryCode: string
  tripLocation?: string
  photo?: any
  quote: string
  mobileQuote?: string
  order?: number
}

const TESTIMONIALS_QUERY = groq`
  *[_type == "testimonial" && active == true] | order(order asc) {
    _id,
    name,
    country,
    countryCode,
    tripLocation,
    photo,
    quote,
    mobileQuote,
    order
  }
`

export async function getTestimonials(): Promise<Testimonial[]> {
  return safeFetch<Testimonial[]>(TESTIMONIALS_QUERY, {}, [])
}

// ---------- Booked Dates ----------
export type BookedDate = {
  _id: string
  startDate: string
  endDate?: string
  label?: string
}

const BOOKED_DATES_QUERY = groq`
  *[_type == "bookedDate"] {
    _id,
    startDate,
    endDate,
    label
  }
`

export async function getBookedDates(): Promise<BookedDate[]> {
  return safeFetch<BookedDate[]>(BOOKED_DATES_QUERY, {}, [])
}

// ---------- Site Settings ----------
export type WildernessStat = {
  label: string
  count: string
  description?: string
  icon?: "tree" | "bird" | "fish" | "mountain"
  examples?: string[]
}

export type SiteSettings = {
  heroHeadline?: string
  heroSubheadline?: string
  heroImage?: any
  heroCtaLabel?: string
  storyHeadline?: string
  storyTagline?: string
  storyBody?: any[]
  storyImage?: any
  wildernessStats?: WildernessStat[]
  contactEmail?: string
  whatsappNumber?: string
  addressLines?: string[]
  facebookUrl?: string
  instagramUrl?: string
  tiktokUrl?: string
  youtubeUrl?: string
  supportLink?: string
}

const SITE_SETTINGS_QUERY = groq`
  *[_type == "siteSettings"][0] {
    heroHeadline,
    heroSubheadline,
    heroImage,
    heroCtaLabel,
    storyHeadline,
    storyTagline,
    storyBody,
    storyImage,
    wildernessStats,
    contactEmail,
    whatsappNumber,
    addressLines,
    facebookUrl,
    instagramUrl,
    tiktokUrl,
    youtubeUrl,
    supportLink
  }
`

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return safeFetch<SiteSettings | null>(SITE_SETTINGS_QUERY, {}, null)
}
