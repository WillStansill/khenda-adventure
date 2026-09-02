"use client"

import { useState } from "react"
import { ChevronDown, MessageCircle } from "lucide-react"
import type { Faq } from "@/sanity/queries"

type Props = {
  faqs?: Faq[]
  whatsappNumber?: string
}

// Shown until the owner adds their own questions in the Website Editor.
const FALLBACK_FAQS: Faq[] = [
  {
    _id: "f1",
    question: "Do I need rafting experience?",
    answer:
      "No. Most of our guests are first-timers. Your guide gives a full safety briefing before you get on the water, and we match the trip to your group's comfort level.",
  },
  {
    _id: "f2",
    question: "Do I need to know how to swim?",
    answer:
      "Being comfortable in water helps, but strong swimming isn't required. Everyone wears a life jacket and helmet, and a safety kayaker travels with every trip.",
  },
  {
    _id: "f3",
    question: "When is the best time to come?",
    answer:
      "October to May is the main season — clear skies, warm days, and good river levels. We pause most trips during the monsoon (roughly June to September).",
  },
  {
    _id: "f4",
    question: "What should I bring?",
    answer:
      "Quick-dry clothes, sandals or water shoes with a strap, sunscreen, and a change of dry clothes. We provide all rafting and safety gear.",
  },
  {
    _id: "f5",
    question: "Can children join?",
    answer:
      "Yes on our easier trips like the Panbang Day Float, usually from about age 8. Message us with ages and we'll recommend the right trip.",
  },
  {
    _id: "f6",
    question: "How do I book and pay?",
    answer:
      "Send an inquiry through the booking form or WhatsApp. We confirm availability within a few hours and arrange payment directly with you — no prepayment is needed to ask.",
  },
]

export default function FaqSection({ faqs, whatsappNumber }: Props) {
  const items = faqs && faqs.length > 0 ? faqs : FALLBACK_FAQS
  const [open, setOpen] = useState<string | null>(items[0]?._id ?? null)
  const wa = whatsappNumber ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}` : null

  return (
    <section
      id="faq"
      className="py-16 md:py-24 px-4 md:px-8 relative z-10 scroll-mt-16 bg-gradient-to-b from-earth-50 via-white to-moss-50/50 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-emerald-200/25 blur-3xl" />

      <div className="relative max-w-3xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-moss-400" />
            <span className="uppercase tracking-[0.25em] text-[11px] md:text-xs font-semibold text-moss-700">
              Good to know
            </span>
            <span className="h-px w-8 bg-moss-400" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-earth-900">
            Questions, answered
          </h2>
        </div>

        <div className="divide-y divide-earth-200 rounded-2xl bg-white/80 backdrop-blur-sm border border-earth-100 shadow-md overflow-hidden">
          {items.map((f) => {
            const isOpen = open === f._id
            return (
              <div key={f._id}>
                <button
                  onClick={() => setOpen(isOpen ? null : f._id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 md:px-7 py-4 md:py-5 hover:bg-emerald-50/60 transition-colors"
                >
                  <span className="font-semibold text-earth-900 text-sm md:text-base">
                    {f.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-700 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 md:px-7 pb-5 md:pb-6 text-earth-700 text-sm md:text-base leading-relaxed">
                      {f.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {wa && (
          <p className="mt-8 text-center text-sm text-earth-600">
            Something else on your mind?{" "}
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-900"
            >
              <MessageCircle className="w-4 h-4" />
              Ask us on WhatsApp
            </a>
          </p>
        )}
      </div>
    </section>
  )
}
