import { useState } from 'react'

const tabs = ['Featured', 'Popular']

export default function JourneysSection() {
  const [activeTab, setActiveTab] = useState('Featured')

  return (
    <section className="py-16 px-20">
      <div className="max-w-[1280px] mx-auto w-full">
        <div className="flex items-end justify-between mb-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-[40px] font-bold leading-[1.2] text-gray-900">
              Explore Nepal — where to go, and what to do
            </h2>
          </div>
          <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-gray-700">Explore All →</a>
        </div>

        <div className="flex items-center gap-6 mb-6">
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

        <div className="relative">
          <div className="flex gap-4 overflow-hidden">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-[237px] h-[220px] rounded-lg bg-gray-200 shrink-0" />
            ))}
          </div>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-gray-900 font-bold text-xl"
            aria-label="Next"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  )
}
