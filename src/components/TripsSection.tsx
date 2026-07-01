import { useState } from 'react'

const trips = [
  {
    title: 'Everest Base Camp Trek',
    region: 'Khumbu',
    difficulty: 'Challenging',
    waypoints: ['Lukla', 'Namche', 'Tengboche', 'Kala Patthar', 'EBC'],
    price: '$1,300',
  },
  {
    title: 'Annapurna Circuit',
    region: 'Annapurna',
    difficulty: 'Moderate',
    waypoints: ['Besisahar', 'Manang', 'Thorong La', 'Muktinath'],
    price: '$1,200',
  },
  {
    title: 'Langtang Valley',
    region: 'Langtang',
    difficulty: 'Moderate',
    waypoints: ['Syabrubesi', 'Lama Hotel', 'Kyanjin'],
    price: '$900',
  },
  {
    title: 'Upper Mustang',
    region: 'Mustang',
    difficulty: 'Challenging',
    waypoints: ['Jomsom', 'Kagbeni', 'Lo Manthang'],
    price: '$1,800',
  },
]

const tabs = ['All', 'Trekking']

export default function TripsSection() {
  const [activeTab, setActiveTab] = useState('All')

  return (
    <section className="pt-[65px] pb-16 px-20">
      <div className="max-w-[1280px] mx-auto w-full">
        <div className="flex items-end justify-between mb-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-[40px] font-bold leading-[1.2] text-gray-900">Trips &amp; Tours</h2>
            <div className="flex items-center gap-6">
              {tabs.map((tab) => (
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
          </div>
          <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-gray-700">View All →</a>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {trips.map((trip) => (
            <div key={trip.title} className="rounded-lg border border-gray-200 overflow-hidden">
              <div className="w-full h-[180px] bg-gray-200 relative">
                <span className="absolute top-4 left-4 bg-yellow px-2.5 py-1 rounded text-[12px] font-bold text-gray-900">
                  {trip.region}
                </span>
              </div>
              <div className="p-4 flex flex-col gap-3">
                <h3 className="text-[16px] font-bold text-gray-900">{trip.title}</h3>
                <div className="flex items-center gap-2 text-[14px] text-gray-600">
                  <span className="w-2 h-2 rounded-full bg-gray-400 shrink-0" />
                  {trip.difficulty}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {trip.waypoints.map((wp) => (
                    <span key={wp} className="border border-gray-200 rounded px-2 py-1 text-[12px] text-gray-600">
                      {wp}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex flex-col">
                    <span className="text-[12px] text-gray-500">From</span>
                    <span className="text-[22px] font-bold text-gray-900">{trip.price}</span>
                  </div>
                  <button className="bg-yellow px-4 py-2 rounded font-bold text-[14px] text-gray-900">
                    Book Now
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
