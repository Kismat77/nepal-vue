import { useState } from 'react'
import imgEBC from '../assets/images/trip-ebc.webp'
import imgAnnapurnaBC from '../assets/images/trip-annapurna-bc.webp'
import imgPoonHill from '../assets/images/trip-poon-hill.webp'
import imgIslandPeak from '../assets/images/trip-island-peak.webp'

const difficultyColor: Record<string, string> = {
  Challenging: '#a6402e',
  Moderate:    '#b5740f',
  Easy:        '#3e7a4e',
}

const trips = [
  {
    image: imgEBC,
    days: '14 Days',
    title: 'Everest Base Camp Trek',
    difficulty: 'Challenging',
    waypoints: ['Lukla', 'Namche', 'Tengboche', 'Kala Patthar', 'EBC'],
    price: '$1,300',
  },
  {
    image: imgAnnapurnaBC,
    days: '5 Days',
    title: 'Annapurna Base Camp Trek',
    difficulty: 'Moderate',
    waypoints: ['Pokhara', 'Ghandruk', 'Chhomrong', 'Jhinu', 'ABC'],
    price: '$600',
  },
  {
    image: imgPoonHill,
    days: '4 Days',
    title: 'Ghorepani Poon Hill Trek',
    difficulty: 'Easy',
    waypoints: ['Nayapul', 'Ghorepani', 'Poon Hill', 'Ghandruk'],
    price: '$300',
  },
  {
    image: imgIslandPeak,
    days: '16 Days',
    title: 'Island Peak Climbing',
    difficulty: 'Challenging',
    waypoints: ['Everest trail', 'Chhukhung', 'Island Peak 6,189m'],
    price: '$2,300',
  },
]

const tabs = ['Trips', 'Adventure']

export default function TripsSection() {
  const [activeTab, setActiveTab] = useState('Trips')

  return (
    <section className="border-t border-gray-200 pt-10 sm:pt-12 lg:pt-[65px] pb-10 sm:pb-12 lg:pb-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">

        {/* Header */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">Most Popular</h2>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 sm:gap-6">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  className="flex flex-col gap-1 items-start"
                  onClick={() => setActiveTab(tab)}
                >
                  <span className={`text-[14px] ${activeTab === tab ? 'text-gray-900' : 'text-gray-500'}`}>
                    {tab}
                  </span>
                  <div className={`h-[3px] w-full rounded-full ${activeTab === tab ? 'bg-yellow' : 'bg-transparent'}`} />
                </button>
              ))}
            </div>
            <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-gray-900 shrink-0">
              Explore All
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </a>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trips.map((trip) => (
            <div key={trip.title} className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-lg">
              {/* Image */}
              <div className="h-[180px] relative shrink-0 w-full overflow-hidden">
                <img src={trip.image} alt={trip.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.28)] to-transparent" />
              </div>
              {/* Days pill */}
              <div className="absolute top-4 left-4 bg-[rgba(27,25,22,0.7)] border border-[#918d89] rounded-[36px] px-[10px] py-[4px]">
                <span className="text-white text-[12px] font-bold">{trip.days}</span>
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col gap-4 flex-1">
                <div className="flex flex-col gap-2">
                  <p className="text-[16px] font-bold text-gray-900 leading-[1.2]">{trip.title}</p>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="shrink-0 w-[7px] h-[7px] rounded-[3.5px]"
                      style={{ backgroundColor: difficultyColor[trip.difficulty] }}
                    />
                    <span className="text-[12px] text-gray-600">{trip.difficulty}</span>
                  </div>
                </div>

                {/* Waypoints */}
                <div className="flex flex-wrap gap-2">
                  {trip.waypoints.map((wp) => (
                    <span key={wp} className="bg-[#f8f7f6] border border-[#e8e7e5] rounded px-[9px] py-[4px] text-[12px] text-gray-600">
                      {wp}
                    </span>
                  ))}
                </div>

                {/* Price + button */}
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-[12px] text-gray-600">From</span>
                    <span className="text-[18px] font-bold text-gray-900 leading-[1.2]">{trip.price}</span>
                  </div>
                  <button className="bg-gray-900 text-white text-[14px] font-bold rounded-full px-5 py-3 flex items-center gap-1.5">
                    View Trip
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
