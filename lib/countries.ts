/**
 * Countries offered in the "Guest review" dropdown in the Website Editor.
 * value = 2-letter code used for the flag image (flagcdn.com).
 * Shared by the Sanity schema and the website so both stay in sync.
 */
export const COUNTRIES: { title: string; value: string }[] = [
  { title: "Bhutan", value: "bt" },
  { title: "India", value: "in" },
  { title: "United States", value: "us" },
  { title: "United Kingdom", value: "gb" },
  { title: "Australia", value: "au" },
  { title: "Canada", value: "ca" },
  { title: "Germany", value: "de" },
  { title: "France", value: "fr" },
  { title: "Netherlands", value: "nl" },
  { title: "Switzerland", value: "ch" },
  { title: "Spain", value: "es" },
  { title: "Italy", value: "it" },
  { title: "Japan", value: "jp" },
  { title: "Singapore", value: "sg" },
  { title: "Thailand", value: "th" },
  { title: "Nepal", value: "np" },
  { title: "Bangladesh", value: "bd" },
  { title: "China", value: "cn" },
  { title: "South Korea", value: "kr" },
  { title: "New Zealand", value: "nz" },
  { title: "Sweden", value: "se" },
  { title: "Norway", value: "no" },
  { title: "Denmark", value: "dk" },
  { title: "Belgium", value: "be" },
  { title: "Austria", value: "at" },
  { title: "Ireland", value: "ie" },
  { title: "Israel", value: "il" },
  { title: "United Arab Emirates", value: "ae" },
  { title: "South Africa", value: "za" },
  { title: "Brazil", value: "br" },
  { title: "Mexico", value: "mx" },
  { title: "Other", value: "un" },
]

export function countryNameFromCode(code?: string): string {
  if (!code) return ""
  return COUNTRIES.find((c) => c.value === code.toLowerCase())?.title || ""
}
