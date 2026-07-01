import { useState } from 'react'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export default function WhereByMonthSection() {
  const [activeMonth, setActiveMonth] = useState('Oct')

  return (
    <section className="py-16 px-20">
      <div className="max-w-[1280px] mx-auto w-full">
        <div className="flex items-end justify-between mb-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-[40px] font-bold leading-[1.2] text-gray-900">Where to go, month by month</h2>
            <p className="text-gray-600 text-[16px]">Select a month to see which destinations are at their best</p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-6">
            {months.map((month) => (
              <button
                key={month}
                className={`text-[14px] text-gray-900 pb-1 relative border-b-[3px] ${
                  activeMonth === month ? 'border-yellow' : 'border-transparent'
                }`}
                onClick={() => setActiveMonth(month)}
              >
                {month}
              </button>
            ))}
          </div>
          <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-gray-700">View All Destinations →</a>
        </div>

        <div className="flex gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex-1 h-[268px] rounded-lg bg-gray-200" />
          ))}
        </div>
      </div>
    </section>
  )
}
