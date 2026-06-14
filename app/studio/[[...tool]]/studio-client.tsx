"use client"

import { NextStudio } from "next-sanity/studio"
import config from "../../../sanity.config"

export default function StudioClient() {
  return (
    <>
      {/* Cancel the desktop right-margin from globals.css so Studio uses the full viewport */}
      <style>{`
        body { margin: 0 !important; padding: 0 !important; }
        html, body, #__next { height: 100%; }
      `}</style>
      <NextStudio config={config} />
    </>
  )
}
