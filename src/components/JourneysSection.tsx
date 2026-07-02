import { useState } from 'react'
import imgFamily from '../assets/images/journey-family.webp'
import imgCouples from '../assets/images/journey-couples.webp'
import imgGroups from '../assets/images/journey-groups.webp'
import imgHoneymoon from '../assets/images/journey-honeymoon.webp'
import imgSolo from '../assets/images/journey-solo.webp'

const tabs = ['By Traveller', 'Most Popular']

const journeys = [
  { label: 'Family',    image: imgFamily },
  { label: 'Couples',   image: imgCouples },
  { label: 'Groups',    image: imgGroups },
  { label: 'Honeymoon', image: imgHoneymoon },
  { label: 'Solo',      image: imgSolo },
]

export default function JourneysSection() {
  const [activeTab, setActiveTab] = useState('By Traveller')

  return (
    <section className="bg-gray-900 py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">

        {/* Title */}
        <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-white">Start your journey</h2>

        {/* Tabs row + Explore All */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                className="flex flex-col gap-1 items-start"
                onClick={() => setActiveTab(tab)}
              >
                <span className={`text-[14px] whitespace-nowrap ${activeTab === tab ? 'text-white' : 'text-gray-500'}`}>
                  {tab}
                </span>
                <div className={`h-[3px] w-full rounded-full transition-colors ${activeTab === tab ? 'bg-yellow' : 'bg-transparent'}`} />
              </button>
            ))}
          </div>
          <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-white shrink-0">
            Explore All
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </a>
        </div>

        {/* Image cards */}
        <div className="relative">
          <div className="flex gap-4 lg:gap-6 items-stretch w-full overflow-x-auto lg:overflow-visible snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {journeys.map((j) => (
              <div key={j.label} className="group w-[70%] sm:w-[280px] lg:w-auto lg:flex-1 h-[220px] shrink-0 snap-start rounded-lg relative overflow-hidden">
                <img src={j.image} alt={j.label} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 rounded-lg" />
                <span className="absolute inset-0 flex items-center justify-center text-white text-[18px] font-bold leading-[1.2]">
                  {j.label}
                </span>
              </div>
            ))}
          </div>

          {/* Next arrow */}
          <button
            className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center text-gray-900 z-10"
            aria-label="Next"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  )
}
