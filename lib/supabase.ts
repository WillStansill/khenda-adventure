import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Type definitions for our database tables
export type Trip = {
  id: string
  date: string
  trip_type: string
  notes: string
  created_at: string
}

export type Guest = {
  id: string
  trip_id: string
  name: string
  nationality: string
  contact_info: string
  waiver_signed: boolean
}

export type IncidentReport = {
  id: string
  trip_id: string
  guests_involved: string[]
  description: string
  created_at: string
}

export type CompanyInfo = {
  id: number
  name: string
  description: string
  location: string
  services: string[]
}
