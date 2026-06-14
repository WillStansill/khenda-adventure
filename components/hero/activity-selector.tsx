"use client"

import { useState } from "react"
import Image from "next/image"
import { useIsMobile } from "@/hooks/use-mobile"
import { ArrowRight } from "lucide-react"

// Define the activity data
const activities = [
  {
    id: "rafting",
    name: "Rafting",
    image: "/images/river-rafting1.jpeg",
    description: "Experience the thrill of Bhutan's pristine rivers with our expert guides.",
    subActivities: [
      {
        id: "royal-manas",
        name: "Royal Manas River",
        description:
          "The most beginner-friendly rafting experience in Bhutan, perfect for families and wildlife lovers.",
      },
      {
        id: "drangme-chhu",
        name: "Drangme Chhu River",
        description:
          "Bhutan's longest and most varied river, offering an adventurous yet manageable whitewater experience.",
      },
      {
        id: "mangde-chhu",
        name: "Mangde Chhu River",
        description:
          "Bhutan's most technical and adrenaline-packed whitewater for skilled paddlers seeking a challenge.",
      },
    ],
  },
  {
    id: "fishing",
    name: "Fishing",
    image: "/images/fishing-new1-updated.jpeg",
    description: "Catch-and-release adventures with the legendary Golden Mahseer in crystal-clear waters.",
    subActivities: [
      {
        id: "panbang-royal-manas",
        name: "Panbang to Royal Manas",
        description: "A full day fishing expedition perfect for beginners or those with limited time.",
      },
      {
        id: "pantang-panbang",
        name: "Pantang to Panbang",
        description: "A 3-day fishing journey through diverse river ecosystems and fishing spots.",
      },
      {
        id: "yangbari-royal-manas",
        name: "Yangbari to Royal Manas",
        description: "An extended 6-7 day fishing expedition accessing remote fishing spots.",
      },
      {
        id: "khenkhar-royal-manas",
        name: "Khenkhar to Royal Manas",
        description: "The ultimate 9+ day fishing adventure for serious enthusiasts.",
      },
    ],
  },
  {
    id: "camping",
    name: "Stay & Explore Panbang",
    image: "/images/panbang-background.jpeg",
    description:
      "Discover comfortable accommodations and unique local adventures in the heart of Bhutan's riverside paradise.",
    subActivities: [
      {
        id: "riverside-camping",
        name: "Riverside Luxury Camping",
        description: "Premium tents with comfortable bedding in scenic riverside locations.",
      },
      {
        id: "traditional-homestays",
        name: "Traditional Homestays",
        description: "Authentic Bhutanese family experience with local cuisine and cultural immersion.",
      },
      {
        id: "eco-lodges",
        name: "Wilderness Eco-Lodges",
        description: "Sustainable accommodations in nature with modern amenities and minimal environmental impact.",
      },
    ],
  },
]

interface ActivitySelectorProps {
  onActivitySelect: (activity: "rafting" | "fishing" | "camping") => void
}

export default function ActivitySelector({ onActivitySelect }: ActivitySelectorProps) {
  const [activeActivity, setActiveActivity] = useState<string | null>(null)
  const [expandedActivity, setExpandedActivity] = useState<string | null>(null)
  const isMobile = useIsMobile()

  // Handle activity hover
  const handleActivityHover = (activityId: string) => {
    if (!isMobile) {
      setActiveActivity(activityId)
      // Ensure the description is visible
      setExpandedActivity(activityId)
    }
  }

  // Handle activity click on mobile
  const handleActivityClick = (activityId: string, isIconClick = false) => {
    if (isMobile) {
      // On mobile, directly navigate to that activity when clicking anywhere
      onActivitySelect(activityId as "rafting" | "fishing" | "camping")
    } else {
      // On desktop, directly navigate to that activity
      onActivitySelect(activityId as "rafting" | "fishing" | "camping")
    }
  }

  return (
    <div className="h-full flex flex-col md:flex-row pb-16 md:pb-0">
      {activities.map((activity) => (
        <div
          key={activity.id}
          className={`relative overflow-hidden transition-all duration-700 ease-out flex-1 flex items-center justify-center group
            ${activeActivity === activity.id ? "md:flex-[2]" : "md:flex-1"}
            ${activeActivity !== null && activeActivity !== activity.id ? "md:flex-[0.8]" : ""}
            ${isMobile ? "min-h-[20vh]" : "h-full hover:flex-[1.5]"}
          `}
          onMouseEnter={() => handleActivityHover(activity.id)}
          onMouseLeave={() => setActiveActivity(null)}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-emerald-500/0 to-blue-800/0 group-hover:from-blue-600/20 group-hover:via-emerald-500/10 group-hover:to-blue-800/30 transition-all duration-700 ease-out z-10"></div>

          <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-400/50 transition-all duration-700 ease-out z-10"></div>

          <div className="absolute inset-0">
            <Image
              src={activity.image || "/placeholder.svg"}
              alt={`${activity.name} in Bhutan`}
              fill
              className="object-cover brightness-75 transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 group-hover:from-black/40 group-hover:to-black/40 transition-all duration-700 ease-out"></div>
          </div>

          {/* Mobile View */}
          {isMobile ? (
            <div className="relative z-20 text-white w-full p-4" onClick={() => handleActivityClick(activity.id)}>
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold drop-shadow-lg transition-all duration-500 group-hover:text-blue-200 group-hover:scale-105">
                  {activity.name}
                </h2>
                <button
                  className="p-1 focus:outline-none group-hover:scale-110 transition-transform duration-300"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleActivityClick(activity.id, true)
                  }}
                  aria-label={`Explore ${activity.name}`}
                >
                  <ArrowRight className="h-5 w-5 transition-all duration-500 group-hover:text-blue-300 group-hover:translate-x-1" />
                </button>
              </div>

              {/* Always visible description */}
              <p className="text-sm text-earth-200 mt-1 group-hover:text-blue-200 transition-colors duration-500">
                {activity.description}
              </p>
            </div>
          ) : (
            /* Desktop View */
            <div
              className="relative z-20 text-white text-center p-4 md:p-8 transition-all duration-500 cursor-pointer w-full h-full flex flex-col justify-center"
              onClick={() => handleActivityClick(activity.id)}
            >
              <h2 className="text-xl md:text-4xl font-bold mb-2 drop-shadow-lg transition-all duration-500 group-hover:text-blue-200 group-hover:scale-105">
                {activity.name}
              </h2>

              {/* Description - visible on hover for desktop */}
              <div
                className={`transition-all duration-700 ease-out overflow-hidden 
                  ${activeActivity === activity.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
                `}
              >
                <p className="mb-3 max-w-xs mx-auto drop-shadow-md bg-black/30 backdrop-blur-sm p-2 md:p-3 rounded-lg text-xs md:text-base group-hover:bg-blue-900/40 transition-all duration-500">
                  {activity.description}
                </p>

                {/* Sub-activities preview */}
                <div className="space-y-2 mb-3">
                  {activity.subActivities.map((subActivity) => (
                    <div
                      key={subActivity.id}
                      className="bg-black/20 backdrop-blur-sm rounded-lg px-3 py-1 mx-auto max-w-xs group-hover:bg-blue-900/30 group-hover:border group-hover:border-blue-300/30 transition-all duration-500"
                    >
                      <p className="text-sm font-medium">{subActivity.name}</p>
                    </div>
                  ))}
                </div>

                <div
                  className={`bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1 md:px-4 md:py-2 inline-block transition-all duration-500 text-sm group-hover:bg-blue-500/40 group-hover:scale-105 group-hover:shadow-lg relative
                    ${activeActivity === activity.id ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"}
                  `}
                >
                  Click to explore {activity.name}
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-[ping_4s_ease-in-out_infinite] transition-opacity duration-300"></div>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
