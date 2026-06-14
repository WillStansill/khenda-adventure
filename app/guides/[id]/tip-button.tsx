"use client"

import { useState } from "react"
import { Heart, X, Wrench } from "lucide-react"

export default function GuideTipButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full inline-flex items-center justify-center gap-2 bg-earth-100 hover:bg-rose-50 text-earth-700 hover:text-rose-700 border border-earth-200 hover:border-rose-200 rounded-md px-4 py-2 text-sm font-medium transition-colors"
      >
        <Heart className="h-4 w-4" />
        Tip this guide
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-sm w-full p-6 md:p-8 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 text-earth-400 hover:text-earth-700 transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-100 mb-4">
                <Wrench className="h-7 w-7 text-amber-600" />
              </div>
              <h3 className="font-serif text-xl font-bold text-earth-900 mb-2">
                Tipping is coming soon
              </h3>
              <p className="text-earth-700 text-sm leading-relaxed mb-6">
                Direct guide tipping is still in development. For now, you can
                show appreciation in person at the end of your trip — Khenda
                will make sure it reaches the right guide.
              </p>
              <button
                onClick={() => setOpen(false)}
                className="w-full px-4 py-2.5 bg-emerald-700 text-white rounded-md hover:bg-emerald-800 text-sm font-semibold transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
