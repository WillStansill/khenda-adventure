import { Mountain, Award, Leaf, Users } from "lucide-react"

const ITEMS = [
  {
    Icon: Mountain,
    stat: "Royal Manas",
    label: "Bhutan's oldest national park",
  },
  {
    Icon: Award,
    stat: "Certified",
    label: "Internationally trained guides",
  },
  {
    Icon: Leaf,
    stat: "558+ / 489+",
    label: "Plant & bird species in the park",
  },
  {
    Icon: Users,
    stat: "Local Hands",
    label: "Owned & run by Panbang locals",
  },
]

export default function TrustBand() {
  return (
    <section
      id="trust-band"
      className="relative z-10 bg-gradient-to-b from-slate-950 via-emerald-950 to-emerald-900 text-emerald-50 overflow-hidden"
    >
      {/* Subtle texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(16,185,129,0.18),transparent_60%),radial-gradient(circle_at_80%_50%,rgba(59,130,246,0.12),transparent_60%)]" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-10 py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {ITEMS.map(({ Icon, stat, label }) => (
            <div
              key={stat}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center mb-3 md:mb-4 group-hover:bg-emerald-500/25 group-hover:scale-110 transition-all duration-500">
                <Icon className="h-5 w-5 md:h-6 md:w-6 text-emerald-300" />
              </div>
              <div className="font-serif text-base md:text-xl font-bold tracking-tight text-white mb-1 leading-tight">
                {stat}
              </div>
              <div className="text-[11px] md:text-sm text-emerald-200/80 leading-snug max-w-[14ch] md:max-w-none">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
