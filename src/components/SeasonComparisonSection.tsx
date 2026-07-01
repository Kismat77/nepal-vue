import imgSunny from '../assets/images/season-pokhara-sunny.webp'
import imgCloudy from '../assets/images/season-pokhara-cloudy.webp'

const features = [
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: 'Best-time guidance for every place & activity',
    text: 'From rhino safaris in Chitwan to high passes in Mustang — we specify the window, not the season.',
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Month-by-month, not vague seasons',
    text: '"Spring" covers February to May. We tell you which two weeks within that window actually matter.',
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
      </svg>
    ),
    title: 'Festival dates & quiet shoulder weeks',
    text: 'Dashain crowds or empty trails — we flag both so you can choose exactly the atmosphere you want.',
  },
]

export default function SeasonComparisonSection() {
  return (
    <section className="py-16 px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">

        {/* Header */}
        <div className="flex flex-col gap-4 max-w-[620px]">
          <h2 className="text-[40px] font-bold leading-[1.2] text-gray-900">We tell you when, not just where</h2>
          <p className="text-gray-600 text-[16px] leading-[1.5]">
            The same valley is unforgettable in October and invisible in July. We tell you exactly when each place is at its peak — so you never travel all this way for a cloud.
          </p>
        </div>

        {/* Split image comparison */}
        <div className="relative w-full h-[640px] rounded-2xl overflow-hidden">
          {/* Left — sunny */}
          <img
            src={imgSunny}
            alt="Pokhara sunny season"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Right — cloudy: clip to right half */}
          <div className="absolute inset-0 left-1/2 overflow-hidden">
            <img
              src={imgCloudy}
              alt="Pokhara off season"
              className="absolute top-0 right-0 h-full w-[200%] max-w-none object-cover object-left"
              style={{ left: '-100%' }}
            />
          </div>
          {/* Center divider line */}
          <div className="absolute inset-y-0 left-1/2 w-px bg-white/60" />
          {/* Center swap button */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45">
            <div className="bg-yellow border-[3px] border-white rounded-[40px] p-2 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="-rotate-45">
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="flex gap-8">
          {features.map((f) => (
            <div key={f.title} className="flex gap-3.5 flex-1">
              <div className="bg-gray-100 rounded p-2 shrink-0 self-start">
                {f.icon}
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-bold text-[16px] text-gray-900 leading-[1.2]">{f.title}</p>
                <p className="text-[14px] text-gray-600 leading-[1.5]">{f.text}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
