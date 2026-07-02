import { useCallback, useEffect, useRef, useState } from 'react'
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
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }, [])

  useEffect(() => {
    if (!dragging) return
    const onMove = (e: PointerEvent) => updateFromClientX(e.clientX)
    const onUp = () => setDragging(false)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [dragging, updateFromClientX])

  return (
    <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">

        {/* Header */}
        <div className="flex flex-col gap-4 max-w-[620px]">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">We tell you when, not just where</h2>
          <p className="text-gray-600 text-[16px] leading-[1.5]">
            The same valley is unforgettable in October and invisible in July. We tell you exactly when each place is at its peak — so you never travel all this way for a cloud.
          </p>
        </div>

        {/* Split image comparison — drag the handle to reveal before/after */}
        <div
          ref={containerRef}
          className={`relative w-full h-[320px] sm:h-[420px] lg:h-[640px] rounded-2xl overflow-hidden select-none ${dragging ? 'cursor-ew-resize' : 'cursor-grab'}`}
        >
          {/* Left — sunny (base layer, always full) */}
          <img
            src={imgSunny}
            alt="Pokhara sunny season"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            draggable={false}
          />
          {/* Right — cloudy: clipped to the area right of the handle */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 0 0 ${position}%)` }}
          >
            <img
              src={imgCloudy}
              alt="Pokhara off season"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              draggable={false}
            />
          </div>
          {/* Divider line */}
          <div
            className="absolute inset-y-0 w-px bg-white/60 pointer-events-none"
            style={{ left: `${position}%` }}
          />
          {/* Drag handle */}
          <div
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 touch-none"
            style={{ left: `${position}%` }}
            onPointerDown={(e) => {
              e.preventDefault()
              setDragging(true)
              updateFromClientX(e.clientX)
            }}
            role="slider"
            aria-label="Compare seasons"
            aria-valuenow={Math.round(position)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="bg-yellow border-[3px] border-white rounded-[40px] p-1.5 sm:p-2 flex items-center justify-center cursor-ew-resize">
              <svg width="24" height="24" className="sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="7 8 3 12 7 16" />
                <polyline points="17 8 21 12 17 16" />
                <line x1="3" y1="12" x2="21" y2="12" />
              </svg>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((f) => (
            <div key={f.title} className="flex gap-3.5">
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
