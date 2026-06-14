"use client"

import { useState } from "react"
import FishingCard from "./fishing-card"
import FishingDetailModal from "./fishing-detail-modal"
import { useIsMobile } from "@/hooks/use-mobile"
import { ChevronLeft } from "lucide-react"

// Fishing options data
const fishingOptions = [
  {
    id: "panbang-royal-manas",
    name: "Panbang to Royal Manas",
    images: ["/images/fishing-new1-updated.jpeg", "/images/fishing-new2.jpeg", "/images/fishing-new3.jpeg"],
    duration: "1 full day",
    difficulty: "Beginner-Friendly",
    description: "A perfect introduction to Bhutanese fishing, suitable for all skill levels.",
    details:
      "This day trip takes you from Panbang to the edge of Royal Manas National Park, where the rivers are teeming with golden mahseer and chocolate mahseer. Our expert guides will provide all necessary equipment and instruction. Best fishing season: October to May when water levels are optimal.",
    highlights: [
      "Perfect for beginners and experienced anglers alike",
      "Catch and release of native mahseer species",
      "Stunning riverside landscapes",
      "Traditional Bhutanese lunch included",
      "Prime season: October to May",
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57578.78427066!2d90.94!3d26.86!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3757d3c5b5a95a29%3A0x9f3a5a0f3d1a8561!2sPanbang!5e0!3m2!1sen!2sbt!4v1663567231284!5m2!1sen!2sbt",
  },
  {
    id: "pantang-panbang",
    name: "Pantang to Panbang",
    images: ["/images/fishing-new2.jpeg", "/images/fishing-new1-updated.jpeg", "/images/fishing-new3.jpeg"],
    duration: "3 days",
    difficulty: "Intermediate",
    description: "A multi-day fishing adventure along pristine river stretches.",
    details:
      "This three-day expedition takes you through some of the most productive fishing waters in Bhutan. Camp along the riverside and enjoy full days of fishing for mahseer, snow trout, and other native species. Optimal fishing conditions from October through May.",
    highlights: [
      "Riverside camping in pristine wilderness",
      "Multiple fishing spots and techniques",
      "Potential for larger trophy fish",
      "Experienced guides with local knowledge",
      "All meals and equipment provided",
      "Best season: October to May",
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57578.78427066!2d90.94!3d26.86!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3757d3c5b5a95a29%3A0x9f3a5a0f3d1a8561!2sPanbang!5e0!3m2!1sen!2sbt!4v1663567231284!5m2!1sen!2sbt",
  },
  {
    id: "yangbari-royal-manas",
    name: "Yangbari to Royal Manas",
    images: ["/images/fishing-advanced1.jpg", "/images/fishing-new1-updated.jpeg", "/images/fishing-new2.jpeg"],
    duration: "6-7 days",
    difficulty: "Advanced",
    description: "An extended fishing expedition accessing remote fishing spots with diverse fishing techniques.",
    details:
      "This week-long adventure takes you deep into the wilderness, accessing remote fishing spots that few anglers ever reach. Target golden mahseer, chocolate mahseer, and other species in pristine waters during the prime fishing season from October to May.",
    highlights: [
      "Remote locations far from typical fishing pressure",
      "Trophy-sized fish potential",
      "Prime season: October to May",
      "Combination of wade fishing and boat fishing",
      "Wilderness camping experience",
      "All-inclusive package with expert guides",
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57578.78427066!2d90.94!3d26.86!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3757d3c5b5a95a29%3A0x9f3a5a0f3d1a8561!2sPanbang!5e0!3m2!1sen!2sbt!4v1663567231284!5m2!1sen!2sbt",
  },
  {
    id: "khenkhar-royal-manas",
    name: "Khenkhar to Royal Manas",
    images: ["/images/fishing-advanced2.jpg", "/images/fishing-new3.jpeg", "/images/fishing-new1-updated.jpeg"],
    duration: "9+ days",
    difficulty: "Expert",
    description: "Our most challenging and rewarding expedition for serious anglers seeking trophy fish.",
    details:
      "This extended expedition is designed for serious anglers looking for the ultimate Bhutanese fishing experience. Access the most remote stretches of river with potential for trophy-sized golden mahseer during the optimal fishing season from October to May.",
    highlights: [
      "Potential for trophy-sized golden mahseer",
      "Extremely remote locations",
      "Wilderness camping",
      "Expert guides with decades of experience",
      "Customizable itinerary based on conditions",
      "All-inclusive package with premium equipment",
      "Best fishing: October to May",
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57578.78427066!2d90.94!3d26.86!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3757d3c5b5a95a29%3A0x9f3a5a0f3d1a8561!2sPanbang!5e0!3m2!1sen!2sbt!4v1663567231284!5m2!1sen!2sbt",
  },
]

interface FishingSectionProps {
  onBackClick: () => void
}

export default function FishingSection({ onBackClick }: FishingSectionProps) {
  const [activeCardId, setActiveCardId] = useState<string | null>(null)
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null)
  const [selectedFishing, setSelectedFishing] = useState<(typeof fishingOptions)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const isMobile = useIsMobile()

  // Handle card hover
  const handleCardHover = (fishingId: string) => {
    if (!isMobile) {
      setActiveCardId(fishingId)
    }
  }

  // Handle card leave
  const handleCardLeave = () => {
    if (!isMobile) {
      setActiveCardId(null)
    }
  }

  // Handle card click
  const handleCardClick = (fishingId: string, isArrowClick?: boolean) => {
    if (isMobile) {
      if (isArrowClick) {
        // Toggle expanded state on arrow click
        setExpandedCardId(expandedCardId === fishingId ? null : fishingId)
      } else {
        // Open modal on card click
        const fishing = fishingOptions.find((r) => r.id === fishingId)
        if (fishing) {
          setSelectedFishing(fishing)
          setIsModalOpen(true)
        }
      }
    } else {
      // On desktop, open modal directly
      const fishing = fishingOptions.find((r) => r.id === fishingId)
      if (fishing) {
        setSelectedFishing(fishing)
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

      {/* Fishing cards container */}
      <div className={`h-full w-full flex flex-col md:flex-row ${isMobile ? "pb-32 safe-area-inset-bottom" : ""}`}>
        {fishingOptions.map((option) => (
          <FishingCard
            key={option.id}
            option={option}
            isActive={activeCardId === option.id}
            isExpanded={expandedCardId === option.id}
            onHover={() => handleCardHover(option.id)}
            onLeave={handleCardLeave}
            onClick={handleCardClick}
            isMobile={isMobile}
          />
        ))}
      </div>

      {/* Fishing detail modal */}
      {selectedFishing && (
        <FishingDetailModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          option={selectedFishing}
          isMobile={isMobile}
        />
      )}
    </div>
  )
}
