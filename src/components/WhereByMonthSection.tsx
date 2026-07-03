import { useState } from 'react'
import { Link } from 'react-router-dom'
import imgChitwan from '../assets/images/month-chitwan.webp'
import imgPokhara from '../assets/images/month-pokhara.webp'
import imgKathmandu from '../assets/images/month-kathmandu.webp'
import imgLumbini from '../assets/images/month-lumbini.webp'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const destinations = [
  { region: 'Bagmati',  name: 'Chitwan',          desc: 'Dry season — best wildlife visibility',      image: imgChitwan },
  { region: 'Gandaki',  name: 'Pokhara',           desc: 'Crystal clear Annapurna views, quiet trails', image: imgPokhara, href: '/destinations/pokhara' },
  { region: 'Bagmati',  name: 'Kathmandu Valley',  desc: 'Low crowds, crisp air, cultural festivals',  image: imgKathmandu },
  { region: 'Lumbini',  name: 'Lumbini',           desc: 'Low crowds, crisp air, cultural festivals',  image: imgLumbini },
]

const gradient = 'linear-gradient(to top, rgba(27,25,22,0.82) 0%, rgba(27,25,22,0.2) 50%, rgba(0,0,0,0) 75%)'

export default function WhereByMonthSection() {
  const [activeMonth, setActiveMonth] = useState('Jan')

  return (
    <section className="bg-gray-900 py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">

        {/* Header */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-white">Where to go, by month</h2>
            <p className="text-gray-100 text-[14px]">Select a month to see which destinations are at their peak.</p>
          </div>
        </div>

        {/* Months + button row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {months.map((month) => (
              <button
                key={month}
                className="flex flex-col gap-1 items-center shrink-0"
                onClick={() => setActiveMonth(month)}
              >
                <span className={`text-[14px] ${activeMonth === month ? 'text-white' : 'text-gray-500'}`}>
                  {month}
                </span>
                <div className={`h-[3px] w-full rounded-full ${activeMonth === month ? 'bg-yellow' : 'bg-transparent'}`} />
              </button>
            ))}
          </div>
          <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-white shrink-0">
            See Full Calendar
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </a>
        </div>

        {/* Destination cards */}
        <div className="flex gap-4 lg:gap-[22px] overflow-x-auto lg:overflow-visible snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {destinations.map((d) => {
            const href = 'href' in d ? d.href : undefined
            const className = "group w-[75%] sm:w-[300px] lg:w-auto lg:flex-1 shrink-0 snap-start relative rounded-lg overflow-hidden flex flex-col justify-between p-4 min-h-[237px] block"
            const content = (
              <>
                <img src={d.image} alt={d.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0" style={{ backgroundImage: gradient }} />
                {/* Region tag - top */}
                <span className="relative self-start bg-teal text-white text-[12px] font-bold px-2.5 py-1 rounded">
                  {d.region}
                </span>
                {/* Name + desc - bottom */}
                <div className="relative flex flex-col gap-1">
                  <p className="text-white text-[25px] font-bold leading-[1.2]">{d.name}</p>
                  <p className="text-gray-100 text-[14px]">{d.desc}</p>
                </div>
              </>
            )
            return href ? (
              <Link key={d.name} to={href} className={className}>{content}</Link>
            ) : (
              <div key={d.name} className={className}>{content}</div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
