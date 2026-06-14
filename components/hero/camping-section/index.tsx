"use client"

import { useState } from "react"
import { ChevronLeft } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"
import CampingCard from "./camping-card"
import CampingDetailModal from "./camping-detail-modal"

// Updated options data for Stay & Explore Panbang with enhanced content
const panbangOptions = [
  {
    id: "riverside-retreats",
    name: "Riverside Retreats & Lodges",
    images: ["/images/camping1.jpeg", "/images/camping3.jpeg", "/images/camping2.jpeg"],
    duration: "1-7 nights",
    amenities: "Comfort in Nature",
    description:
      "Experience the perfect blend of comfort and nature with our selection of accommodations along Bhutan's pristine rivers.",
    details:
      "🏕️ Riverside Retreats & Lodges\nComfort in Nature | 1-7 Nights\n\nDiscover the perfect place to stay during your Panbang adventure. From luxury riverside tents to authentic homestays and eco-friendly lodges, we offer accommodations that connect you with Bhutan's natural beauty while providing the comfort you need.\n\nOptions include:\n• Premium riverside camps with comfortable bedding, private areas, and gourmet meals\n• Traditional village homestays with authentic Bhutanese families\n• Eco-friendly lodges built with sustainable materials and powered by renewable energy\n\nAll accommodations feature stunning views, access to nature, and the warm hospitality that Bhutan is known for.",
    highlights: [
      "Riverside luxury camping",
      "Traditional homestays",
      "Eco-friendly lodges",
      "Authentic local cuisine",
      "Stunning natural settings",
    ],
    mapEmbed:
      '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3559.415251539946!2d90.97153107522237!3d26.858544976679518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjbCsDUxJzMwLjgiTiA5MMKwNTgnMjYuOCJF!5e0!3m2!1sen!2sus!4v1746556294106!5m2!1sen!2sus" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
    colorTheme: "amber",
    icon: "🏕️",
    accommodationDetails:
      "Our riverside retreats feature premium canvas tents with comfortable bedding, private sitting areas, and solar lighting. Traditional homestays offer private rooms in family homes with authentic Bhutanese architecture and decor. Eco-lodges provide sustainable cabins built with local materials and powered by renewable energy.",
    mealDetails:
      "Enjoy gourmet meals prepared by our chef using fresh local ingredients at our riverside camps. Experience authentic home-cooked Bhutanese meals shared with your host family in homestays. Savor farm-to-table dining featuring organic local produce at our eco-lodges.",
    experienceDetails:
      "Fall asleep to the gentle sounds of the Mangde and Drangme Chhu rivers and wake up to breathtaking mountain views. Enjoy evening campfires under star-filled skies and optional morning yoga sessions. In homestays, immerse yourself in daily Bhutanese life and gain authentic cultural insights from your hosts.",
  },
  {
    id: "wilderness-adventures",
    name: "Wilderness & Wildlife Journeys",
    images: ["/images/bhutan-waterfall.jpeg", "/images/our-experience2.jpeg", "/images/bhutan-bridge.jpeg"],
    duration: "Half-day to multi-day",
    amenities: "Guided Explorations",
    description:
      "Venture into Bhutan's pristine jungles and wilderness areas with expert local guides to discover incredible biodiversity.",
    details:
      "🌿 Wilderness & Wildlife Journeys\nGuided Explorations | Half-day to Multi-day\n\nExplore the untouched wilderness surrounding Panbang with our expert local guides. Bhutan's commitment to conservation has preserved these areas as biodiversity hotspots, home to rare and endangered species.\n\nExperiences include:\n• Guided jungle treks through pristine forests of the Royal Manas National Park\n• Wildlife spotting expeditions to see golden langurs, hornbills, and possibly even tigers\n• Bird watching tours in one of Asia's premier birding destinations\n• Botanical walks to discover medicinal plants and rare orchids\n• Photography expeditions to capture Bhutan's natural beauty\n\nAll journeys are led by experienced local guides with deep knowledge of the area's ecology and wildlife.",
    highlights: [
      "Jungle treks",
      "Wildlife spotting",
      "Bird watching",
      "Botanical exploration",
      "Photography opportunities",
    ],
    mapEmbed:
      '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d453473.76589774387!2d90.63991265!3d27.383091250000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3759316b33128e45%3A0xf7dfac779f8a7eb2!2sMangde%20Chhu%20River!5e0!3m2!1sen!2sus!4v1745339042470!5m2!1sen!2sus" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
    colorTheme: "emerald",
    icon: "🌿",
    accommodationDetails:
      "During multi-day wilderness journeys, we provide comfortable camping equipment with quality tents, sleeping bags, and camping mats. Our team sets up camp in carefully selected locations that offer both safety and stunning views of Bhutan's natural landscapes.",
    mealDetails:
      "Our wilderness journeys include freshly prepared meals cooked by our experienced field chefs. We use locally sourced ingredients whenever possible and can accommodate dietary restrictions. Enjoy traditional Bhutanese dishes and international cuisine even in remote locations.",
    experienceDetails:
      "Our expert guides will lead you through pristine forests to spot rare wildlife including golden langurs, hornbills, and over 400 species of birds. Learn about Bhutan's conservation efforts that have preserved these biodiversity hotspots. Capture stunning photographs of landscapes ranging from misty waterfalls to ancient forest groves.",
  },
  {
    id: "cultural-immersions",
    name: "Cultural Immersions & Festivals",
    images: ["/images/cultural-immersion1.png", "/images/cultural-immersion2.png", "/images/immersion1.jpeg"],
    duration: "Varies by event",
    amenities: "Authentic Experiences",
    description:
      "Immerse yourself in the rich cultural heritage of Panbang through local festivals, traditions, and community interactions.",
    details:
      "🏮 Cultural Immersions & Festivals\nAuthentic Experiences | Varies by event\n\nExperience the living traditions and vibrant culture of Panbang through immersive cultural experiences and seasonal festivals. Connect with local communities and gain insight into Bhutanese ways of life that have been preserved for generations.\n\nExperiences include:\n• Seasonal festivals celebrating local traditions and Buddhist practices\n• Traditional craft demonstrations and workshops including weaving and bamboo crafts\n• Local cuisine experiences and cooking classes featuring Bhutanese specialties\n• Village tours and community interactions with local families\n• Agricultural activities and traditional farming practices\n\nThese experiences offer authentic insights into Bhutanese culture while supporting local communities and preserving traditional knowledge.",
    highlights: ["Seasonal festivals", "Traditional crafts", "Local cuisine", "Village life", "Community interactions"],
    mapEmbed:
      '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56845.731664559244!2d91.29154765!3d27.0662226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375bfbf8ed68311f%3A0xc292b666caafe54b!2sDrangme%20Chhu%20River!5e0!3m2!1sen!2sus!4v1745339147166!5m2!1sen!2sus" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
    colorTheme: "rose",
    icon: "🏮",
    accommodationDetails:
      "During cultural immersions, stay in our comfortable hotel accommodations or scenic campground lodging in the village of Panbang. Our hotel features traditional Bhutanese architecture with modern amenities, while our campground offers well-equipped tents with stunning views of the surrounding landscape. Both options provide easy access to village activities and cultural experiences.",
    mealDetails:
      "Enjoy authentic Bhutanese cuisine at our hotel restaurant and campground dining facilities, featuring traditional dishes like ema datshi (chili cheese), red rice, and momos (dumplings). Our chefs use fresh local ingredients and can arrange cooking demonstrations where you can learn about traditional Bhutanese cooking techniques and local ingredients.",
    experienceDetails:
      "Participate in seasonal festivals that celebrate Bhutanese traditions, Buddhism, and agricultural cycles throughout the year. Visit local artisans to learn traditional crafts like weaving, bamboo work, and wood carving. Experience village life through guided tours and community interactions, including visits to local farms, prayer ceremonies, and cultural gatherings that showcase centuries-old traditions.",
  },
]

interface CampingSectionProps {
  onBackClick: () => void
}

export default function CampingSection({ onBackClick }: CampingSectionProps) {
  const [activeCamping, setActiveCamping] = useState<string | null>(null)
  const [selectedCamping, setSelectedCamping] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [expandedCamping, setExpandedCamping] = useState<string | null>(null)
  const isMobile = useIsMobile()

  // Handle camping card click
  const handleCampingClick = (campingId: string, isArrowClick = false) => {
    if (isMobile) {
      // If it's an arrow click, just toggle the expanded state
      if (isArrowClick) {
        setExpandedCamping(expandedCamping === campingId ? null : campingId)
        return
      }

      // If the camping option is already expanded and it's not an arrow click, open the modal
      if (expandedCamping === campingId) {
        setSelectedCamping(campingId)
        setIsModalOpen(true)
      } else {
        // If not expanded, expand it
        setExpandedCamping(campingId)
      }
    } else {
      // On desktop, directly open the modal
      setSelectedCamping(campingId)
      setIsModalOpen(true)
    }
  }

  // Get the selected camping option data
  const getSelectedCamping = () => {
    return panbangOptions.find((option) => option.id === selectedCamping)
  }

  return (
    <div className="h-full relative">
      {/* Back button for mobile */}
      {isMobile && (
        <div className="absolute top-4 left-4 z-30">
          <button
            onClick={onBackClick}
            className="bg-black/30 backdrop-blur-sm text-white rounded-full p-2 flex items-center transition-all duration-200 hover:bg-black/50"
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="ml-1">Back</span>
          </button>
        </div>
      )}

      {/* Camping Cards Section */}
      <div className={`h-full flex flex-col md:flex-row ${isMobile ? "pb-16" : "pb-0"}`}>
        {panbangOptions.map((option) => (
          <CampingCard
            key={option.id}
            option={option}
            isActive={activeCamping === option.id}
            isExpanded={expandedCamping === option.id}
            onHover={() => setActiveCamping(option.id)}
            onLeave={() => setActiveCamping(null)}
            onClick={handleCampingClick}
            isMobile={isMobile}
          />
        ))}
      </div>

      {/* Camping Detail Modal */}
      <CampingDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        option={getSelectedCamping()}
        isMobile={isMobile}
      />
    </div>
  )
}
