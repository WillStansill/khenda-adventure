"use client"

import { useState } from "react"
import RiverCard from "./river-card"
import RiverDetailModal from "./river-detail-modal"
import { useIsMobile } from "@/hooks/use-mobile"
import { ChevronLeft } from "lucide-react"

// River options data
const riverOptions = [
  {
    id: "royal-manas",
    name: "Royal Manas",
    images: ["/images/manas-river.jpg", "/images/royal-manas.jpeg", "/images/drangme-chhu-river.png"],
    duration: "1-3 days",
    difficulty: "Class II-III",
    skillLevel: "Beginner", // Keeping for compatibility but will use difficulty for display
    description: "Navigate pristine waters through Bhutan's oldest national park with incredible wildlife encounters.",
    details:
      "The Royal Manas River flows through Bhutan's oldest and most biodiverse national park, offering an extraordinary combination of moderate white-water thrills and unparalleled wildlife viewing. As you drift through Class II-III rapids, the pristine jungle canopy comes alive with the calls of over 365 bird species, while elephants, tigers, and golden langurs roam the riverbanks. This UNESCO World Heritage site provides the perfect introduction to Bhutan's wilderness, where every bend reveals new wonders and the ancient forests whisper stories of conservation success.",
    highlights: [
      "UNESCO World Heritage site",
      "Wildlife sightings including elephants and tigers",
      "365+ bird species",
      "Class II-III rapids suitable for beginners",
      "Pristine jungle scenery",
      "Cultural interactions with local communities",
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57578.78427066!2d90.94!3d26.86!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3757d3c5b5a95a29%3A0x9f3a5a0f3d1a8561!2sRoyal%20Manas%20National%20Park!5e0!3m2!1sen!2sbt!4v1663567231284!5m2!1sen!2sbt",
  },
  {
    id: "drangme-chhu",
    name: "Drangme Chhu",
    images: ["/images/drangme-chhu.jpg", "/images/drangme-chhu-river.png", "/images/royal-manas.jpeg"],
    duration: "2-4 days",
    difficulty: "Class III-IV",
    skillLevel: "Intermediate",
    description: "Challenge yourself on the technical rapids of Drangme Chhu, Bhutan's most exciting river.",
    details:
      "The Drangme Chhu River provides the most technical and exciting white-water rafting experience in Bhutan. With Class III-IV rapids, this river is perfect for experienced rafters looking for an adrenaline rush while surrounded by spectacular Himalayan scenery.",
    highlights: [
      "Most technical rapids in Bhutan",
      "Class III-IV difficulty",
      "Spectacular Himalayan views",
      "Remote wilderness experience",
      "Expert guides required",
      "Multi-day camping expeditions available",
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114472.4567890123!2d91.5!3d27.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e194f0b1234567%3A0x1234567890abcdef!2sDrangme%20Chhu!5e0!3m2!1sen!2sbt!4v1663567231284!5m2!1sen!2sbt",
  },
  {
    id: "nyera-ama-chhu",
    name: "Nyera Ama Chhu",
    images: ["/images/nyera-ama-chhu.jpg", "/images/royal-manas.jpeg", "/images/drangme-chhu-river.png"],
    duration: "1.5-2 hours",
    difficulty: "Class II-III",
    skillLevel: "Beginner",
    description: "Drift down the emerald Mo Chhu through terraced fields and bamboo groves with cultural landmarks.",
    details:
      "Embark on a gently thrilling drift down the emerald-hued Mo Chhu, where glacial-fed waters carve through terraced fields and bamboo groves. The river offers moderate rapids—typically Class II–III—that deliver a delightful balance of scenic serenity and splashy adventure.",
    highlights: [
      "Punakha Dzong views",
      "Terraced fields and bamboo groves",
      "Cultural landmarks",
      "Family-friendly rapids",
      "Scenic photography opportunities",
      "Beginner-friendly experience",
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114472.4567890123!2d89.8!3d27.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e194f0b1234567%3A0x1234567890abcdef!2sPunakha%20Dzong!5e0!3m2!1sen!2sbt!4v1663567231284!5m2!1sen!2sbt",
  },
]

interface RaftingSectionProps {
  onBackClick: () => void
}

export default function RaftingSection({ onBackClick }: RaftingSectionProps) {
  const [activeCardId, setActiveCardId] = useState<string | null>(null)
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null)
  const [selectedRiver, setSelectedRiver] = useState<(typeof riverOptions)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const isMobile = useIsMobile()

  // Handle card hover
  const handleCardHover = (riverId: string) => {
    if (!isMobile) {
      setActiveCardId(riverId)
    }
  }

  // Handle card leave
  const handleCardLeave = () => {
    if (!isMobile) {
      setActiveCardId(null)
    }
  }

  // Handle card click
  const handleCardClick = (riverId: string, isArrowClick?: boolean) => {
    if (isMobile) {
      if (isArrowClick) {
        // Toggle expanded state on arrow click
        setExpandedCardId(expandedCardId === riverId ? null : riverId)
      } else {
        // Open modal on card click
        const river = riverOptions.find((r) => r.id === riverId)
        if (river) {
          setSelectedRiver(river)
          setIsModalOpen(true)
        }
      }
    } else {
      // On desktop, open modal directly
      const river = riverOptions.find((r) => r.id === riverId)
      if (river) {
        setSelectedRiver(river)
        setIsModalOpen(true)
      }
    }
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Back button for mobile */}
      {isMobile && (
        <button
          onClick={onBackClick}
          className="absolute top-4 left-4 z-10 bg-black/30 backdrop-blur-sm text-white rounded-full p-2 flex items-center"
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="ml-1">Back</span>
        </button>
      )}

      {/* River cards container */}
      <div className={`h-full w-full flex flex-col md:flex-row ${isMobile ? "pb-16" : ""}`}>
        {riverOptions.map((river) => (
          <RiverCard
            key={river.id}
            river={river}
            isActive={activeCardId === river.id}
            isExpanded={expandedCardId === river.id}
            onHover={() => handleCardHover(river.id)}
            onLeave={handleCardLeave}
            onClick={handleCardClick}
            isMobile={isMobile}
          />
        ))}
      </div>

      {/* River detail modal */}
      {selectedRiver && (
        <RiverDetailModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          river={selectedRiver}
          isMobile={isMobile}
        />
      )}
    </div>
  )
}
