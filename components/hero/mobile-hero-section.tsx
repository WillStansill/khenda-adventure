"use client"

import { useState } from "react"
import { MapPin, Clock, Users, X, ChevronUp } from "lucide-react"
import Image from "next/image"

interface MobileHeroSectionProps {
  onActivitySelect: (activity: string) => void
}

interface Trip {
  name: string
  difficulty?: string
  duration: string
  target?: string
  type?: string
  description?: string
  images?: string[]
}

interface TripModalProps {
  trip: Trip
  isOpen: boolean
  onClose: () => void
  activityType: string
}

function TripModal({ trip, isOpen, onClose, activityType }: TripModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full max-h-[80vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300">
        {/* Header with image */}
        <div className="relative h-48">
          <Image
            src={trip.images?.[0] || "/placeholder.svg"}
            alt={trip.name}
            fill
            className="object-cover rounded-t-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-t-2xl" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm text-white rounded-full p-2 hover:bg-black/50 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="text-xl font-bold">{trip.name}</h3>
            <p className="text-sm opacity-90">{trip.duration}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
              {trip.duration}
            </span>
            {trip.difficulty && (
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                {trip.difficulty}
              </span>
            )}
            {trip.target && (
              <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-sm font-medium">
                {trip.target}
              </span>
            )}
            {trip.type && (
              <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                {trip.type}
              </span>
            )}
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">
            {trip.description ||
              `Experience the best of ${trip.name} with our expert guides. This ${activityType} adventure offers unforgettable moments in Bhutan's pristine wilderness.`}
          </p>

          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3 text-gray-600">
              <Clock className="h-5 w-5 text-emerald-600" />
              <span>Duration: {trip.duration}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Users className="h-5 w-5 text-emerald-600" />
              <span>Expert local guides included</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <MapPin className="h-5 w-5 text-emerald-600" />
              <span>Royal Manas National Park region</span>
            </div>
          </div>

          <button
            onClick={() => {
              onClose()
              setTimeout(() => {
                const el = document.getElementById("booking-form")
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
              }, 100)
            }}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
          >
            Book This Adventure
          </button>
        </div>
      </div>
    </div>
  )
}

export default function MobileHeroSection({ onActivitySelect }: MobileHeroSectionProps) {
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null)
  const [expandedActivity, setExpandedActivity] = useState<string | null>(null)
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null)
  const [selectedActivityType, setSelectedActivityType] = useState<string>("")

  const activities = [
    {
      id: "rafting",
      title: "River Rafting",
      subtitle: "Thrilling Rapids",
      image: "/images/manas-river.jpg",
      icon: "🚣",
      description: "Experience the rush of Bhutan's pristine rivers",
      features: ["Class II-IV Rapids", "1-3 Days", "All Skill Levels"],
      trips: [
        {
          name: "Royal Manas River",
          difficulty: "Class II-III",
          duration: "1-3 days",
          description:
            "Perfect for beginners and families, this gentle river offers stunning wildlife viewing opportunities alongside exciting but manageable rapids. Navigate through the heart of Royal Manas National Park with chances to spot elephants, tigers, and over 400 bird species.",
          images: ["/images/manas-river.jpg"],
        },
        {
          name: "Nyera Ama Chhu",
          difficulty: "Class II-III",
          duration: "1-2 days",
          description:
            "Experience the Mo Chhu river system with cultural landmarks including views of the iconic Punakha Dzong. This scenic route combines moderate rapids with breathtaking mountain vistas and traditional Bhutanese architecture.",
          images: ["/images/nyera-ama-chhu.jpg"],
        },
        {
          name: "Drangme Chhu",
          difficulty: "Class III-IV",
          duration: "2-4 days",
          description:
            "Bhutan's longest river offers the most diverse rafting experience with challenging rapids, pristine wilderness, and incredible biodiversity. This adventure takes you through remote valleys with opportunities for wildlife photography and cultural immersion.",
          images: ["/images/drangme-chhu.jpg"],
        },
      ],
    },
    {
      id: "fishing",
      title: "Fishing Expeditions",
      subtitle: "Pristine Waters",
      image: "/images/fishing-advanced1.jpg",
      icon: "🎣",
      description: "Cast your line in untouched mountain streams",
      features: ["Golden Mahseer", "2-5 Days", "Guided Experience"],
      trips: [
        {
          name: "Yangbari to Royal Manas",
          duration: "2-3 days",
          target: "Golden Mahseer",
          description:
            "An accessible fishing adventure perfect for beginners and experienced anglers alike. Fish for the legendary Golden Mahseer in crystal-clear mountain streams while enjoying comfortable camping and expert guidance.",
          images: ["/images/fishing-advanced1.jpg"],
        },
        {
          name: "Khenkhar to Royal Manas",
          duration: "3-4 days",
          target: "Trout & Mahseer",
          description:
            "Extended fishing expedition through diverse river ecosystems. Target both Golden Mahseer and native trout species while exploring remote fishing spots accessible only by foot through pristine wilderness.",
          images: ["/images/fishing-advanced2.jpg"],
        },
        {
          name: "Manas River Expedition",
          duration: "4-5 days",
          target: "Trophy Mahseer",
          description:
            "The ultimate fishing adventure for serious anglers. Target trophy-sized Golden Mahseer in the pristine waters of the Manas River system, with opportunities for wildlife viewing and cultural immersion.",
          images: ["/images/manas-river.jpg"],
        },
        {
          name: "Drangme Chhu Fishing",
          duration: "3-5 days",
          target: "Multiple Species",
          description:
            "Fish Bhutan's longest river system with diverse species including Golden Mahseer, Snow Trout, and Chocolate Mahseer. This expedition combines excellent fishing with stunning mountain scenery.",
          images: ["/images/drangme-chhu.jpg"],
        },
      ],
    },
    {
      id: "camping",
      title: "Stay and Explore Panbang",
      subtitle: "Cultural Immersion",
      image: "/images/wilderness-camping1.jpg", // Updated main camping image
      icon: "🏕️",
      description: "Immerse yourself in Bhutan's rich culture and pristine wilderness",
      features: ["Cultural Tours", "3-7 Days", "Local Guides"],
      trips: [
        {
          name: "Riverside Retreats and Lodges",
          duration: "3-5 days",
          type: "Accommodation",
          description:
            "Stay in traditional riverside lodges with modern amenities. Wake up to the sounds of flowing rivers and bird songs while enjoying authentic Bhutanese hospitality and cuisine prepared with local ingredients.",
          images: ["/images/riverside-camping1.jpg"], // Updated to use riverside camping image
        },
        {
          name: "Wilderness and Wildlife Journeys",
          duration: "4-7 days",
          type: "Wildlife",
          description:
            "Explore Royal Manas National Park's incredible biodiversity with expert naturalist guides. Track rare species, enjoy luxury camping, and witness one of Asia's most successful conservation stories.",
          images: ["/images/wilderness-camping2.jpg"], // Updated to use wilderness camping image
        },
        {
          name: "Cultural Immersions and Festivals",
          duration: "2-6 days",
          type: "Cultural",
          description:
            "Experience authentic Bhutanese village life in Panbang through comfortable hotel and campground accommodations. Participate in traditional festivals, witness ancient ceremonies, and learn local crafts while staying in our well-appointed lodges or scenic camping facilities throughout the year.",
          images: ["/images/cultural-immersion1.jpg"],
        },
      ],
    },
  ]

  const handleCardClick = (activityId: string) => {
    if (expandedActivity === activityId) {
      setExpandedActivity(null) // Fixed: Second click should minimize, not navigate
    } else {
      setExpandedActivity(activityId) // First click - expand details
    }
  }

  const handleMinimize = (activityId: string) => {
    setExpandedActivity(null)
  }

  const handleTripClick = (trip: Trip, activityType: string) => {
    setSelectedTrip(trip)
    setSelectedActivityType(activityType)
  }

  return (
    <div className="min-h-[85vh] bg-gradient-to-b from-emerald-50 to-white px-4 py-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-emerald-100 px-4 py-2 rounded-full mb-4">
          <MapPin className="h-4 w-4 text-emerald-600" />
          <span className="text-emerald-700 text-sm font-medium">Royal Manas, Bhutan</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Welcome to
          <br />
          <span className="text-emerald-600">Khenda Adventures</span>
        </h1>

        <p className="text-gray-600 text-lg mb-6 max-w-sm mx-auto">
          Discover Bhutan's pristine wilderness through authentic adventures
        </p>
      </div>

      {/* Activity Cards */}
      <div className="space-y-4 mb-8">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-700 ease-out cursor-pointer transform ${
              expandedActivity === activity.id ? "ring-2 ring-emerald-500 shadow-xl scale-[1.02]" : "hover:shadow-xl"
            }`}
            onClick={() => handleCardClick(activity.id)}
          >
            {/* Card Header */}
            <div className="relative h-32">
              <Image src={activity.image || "/placeholder.svg"} alt={activity.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-4 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">{activity.icon}</span>
                  <h3 className="text-lg font-bold">{activity.title}</h3>
                </div>
                <p className="text-sm opacity-90">{activity.subtitle}</p>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-4">
              <p className="text-gray-600 text-sm mb-3">{activity.description}</p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-4">
                {activity.features.map((feature, index) => (
                  <span
                    key={index}
                    className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <div className="text-center">
                <span className="text-emerald-600 text-sm font-medium">
                  {expandedActivity === activity.id ? "Tap to Dismiss" : "Tap to explore"}
                </span>
              </div>

              {expandedActivity === activity.id && (
                <div className="mt-4 pt-4 border-t border-gray-100 animate-in slide-in-from-top-4 duration-700 ease-out">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">Available Options:</h4>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleMinimize(activity.id)
                      }}
                      className="text-gray-400 hover:text-gray-600 transition-colors duration-300"
                    >
                      <ChevronUp className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="space-y-2 mb-4">
                    {activity.trips.map((trip, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 rounded-lg p-3 cursor-pointer hover:bg-gray-100 transition-all duration-300 ease-out transform hover:scale-[1.01]"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleTripClick(trip, activity.title)
                        }}
                      >
                        <div className="font-medium text-gray-900">{trip.name}</div>
                        <div className="text-sm text-gray-600 mt-1">
                          {trip.duration} • {trip.difficulty || trip.target || trip.type}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>Multi-day trips</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="h-4 w-4" />
                      <span>Expert guides</span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      const bookingSection = document.getElementById("booking")
                      if (bookingSection) {
                        bookingSection.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                    className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors duration-300 mt-4"
                  >
                    Book This Adventure
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <TripModal
        trip={selectedTrip!}
        isOpen={!!selectedTrip}
        onClose={() => setSelectedTrip(null)}
        activityType={selectedActivityType}
      />
    </div>
  )
}
