import { useState } from 'react'
import imgMustang from '../assets/images/hero-mustang.webp'
import imgMuktinath from '../assets/images/hero-muktinath.webp'
import imgAnnapurna from '../assets/images/hero-annapurna.webp'
import imgRara from '../assets/images/hero-rara.webp'
import imgPokhara from '../assets/images/hero-pokhara.webp'
import imgKathmandu from '../assets/images/hero-kathmandu.webp'
import imgLumbini from '../assets/images/hero-lumbini.webp'

const destinations = [
  { name: 'Mustang',          src: imgMustang },
  { name: 'Muktinath',        src: imgMuktinath },
  { name: 'Annapurna',        src: imgAnnapurna },
  { name: 'Rara',             src: imgRara },
  { name: 'Pokhara',          src: imgPokhara },
  { name: 'Kathmandu Valley', src: imgKathmandu },
  { name: 'Lumbini',          src: imgLumbini },
]

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<'Destinations' | 'Activities'>('Destinations')

  return (
    <section className="bg-white py-20 px-20 flex flex-col items-center">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col items-center gap-8">
        <h1 className="text-[49px] font-bold leading-[1.2] text-gray-900 text-center">
          Explore Nepal - where to go, and what to do
        </h1>
        <div className="border border-gray-200 rounded-full flex items-center w-[434px] pl-5 pr-1.5 py-1.5">
          <input
            type="text"
            className="flex-1 text-[14px] text-gray-500 bg-transparent outline-none placeholder:text-gray-500"
            placeholder="Search your destination in Nepal"
          />
          <button className="bg-yellow rounded-full p-3 shrink-0" aria-label="Search">
            <svg className="w-4 h-4 text-gray-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto w-full mt-12 flex flex-col gap-6">
        <div className="flex items-center gap-6">
          {(['Destinations', 'Activities'] as const).map((tab) => (
            <button
              key={tab}
              className={`pb-1 text-[14px] border-b-[3px] ${
                activeTab === tab
                  ? 'text-gray-900 border-yellow'
                  : 'text-gray-500 border-transparent'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex gap-4 w-full">
          {destinations.map((dest) => (
            <div key={dest.name} className="flex-1 h-[120px] rounded-lg relative overflow-hidden bg-gray-200">
              <img src={dest.src} alt={dest.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <span className="absolute bottom-3 left-3 text-white text-[14px]">{dest.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
