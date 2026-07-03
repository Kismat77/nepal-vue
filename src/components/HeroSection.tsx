import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import imgMustang from '../assets/images/hero-mustang.webp'
import imgMuktinath from '../assets/images/hero-muktinath.webp'
import imgAnnapurna from '../assets/images/hero-annapurna.webp'
import imgRara from '../assets/images/hero-rara.webp'
import imgPokhara from '../assets/images/hero-pokhara.webp'
import imgKathmandu from '../assets/images/hero-kathmandu.webp'
import imgLumbini from '../assets/images/hero-lumbini.webp'
import imgChitwan from '../assets/images/hero-chitwan.jpg'
import imgBhaktapur from '../assets/images/hero-bhaktapur.jpg'
import imgNagarkot from '../assets/images/hero-nagarkot.jpg'
import imgGosaikunda from '../assets/images/hero-gosaikunda.jpg'
import imgIlam from '../assets/images/hero-ilam.jpg'
import imgTrekking from '../assets/images/activity-trekking.jpg'
import imgParagliding from '../assets/images/activity-paragliding.jpg'
import imgRafting from '../assets/images/activity-rafting.jpg'
import imgBungee from '../assets/images/activity-bungee.jpg'
import imgSafari from '../assets/images/activity-safari.jpg'
import imgBiking from '../assets/images/activity-biking.jpg'
import imgBallooning from '../assets/images/activity-ballooning.jpg'
import imgClimbing from '../assets/images/activity-climbing.jpg'

const destinations = [
  { name: 'Mustang',          src: imgMustang },
  { name: 'Muktinath',        src: imgMuktinath },
  { name: 'Annapurna',        src: imgAnnapurna },
  { name: 'Rara',             src: imgRara },
  { name: 'Pokhara',          src: imgPokhara, href: '/destinations/pokhara' },
  { name: 'Kathmandu Valley', src: imgKathmandu },
  { name: 'Lumbini',          src: imgLumbini },
  { name: 'Chitwan',          src: imgChitwan },
  { name: 'Bhaktapur',        src: imgBhaktapur },
  { name: 'Nagarkot',         src: imgNagarkot },
  { name: 'Gosaikunda',       src: imgGosaikunda },
  { name: 'Ilam',             src: imgIlam },
]

const activities = [
  { name: 'Trekking',          src: imgTrekking },
  { name: 'Paragliding',       src: imgParagliding },
  { name: 'White-water Rafting', src: imgRafting },
  { name: 'Bungee Jumping',    src: imgBungee },
  { name: 'Jungle Safari',     src: imgSafari },
  { name: 'Mountain Biking',   src: imgBiking },
  { name: 'Hot Air Ballooning', src: imgBallooning },
  { name: 'Rock Climbing',     src: imgClimbing },
]

const CARD_WIDTH = 169
const CARD_GAP = 16

function CaretRightIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

function CaretLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<'Destinations' | 'Activities'>('Destinations')
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const slides = activeTab === 'Destinations' ? destinations : activities

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })

  useLayoutEffect(() => {
    const el = tabRefs.current[activeTab]
    if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth })
  }, [activeTab])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onScroll = () => setCanScrollPrev(el.scrollLeft > 4)
    el.addEventListener('scroll', onScroll)
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ left: 0 })
    setCanScrollPrev(false)
  }, [activeTab])

  const scrollNext = () => {
    const el = scrollRef.current
    if (!el) return
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1
    el.scrollTo({
      left: atEnd ? 0 : el.scrollLeft + CARD_WIDTH + CARD_GAP,
      behavior: 'smooth',
    })
  }

  const scrollPrev = () => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({
      left: Math.max(0, el.scrollLeft - (CARD_WIDTH + CARD_GAP)),
      behavior: 'smooth',
    })
  }

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-20 flex flex-col items-center">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col items-center gap-6 lg:gap-8">
        <h1 className="w-full max-w-[644px] text-[28px] sm:text-[36px] lg:text-[49px] font-bold leading-[1.2] text-gray-900 text-center">
          Explore Nepal - where to go, and what to do
        </h1>
        <div className="border border-gray-200 rounded-full flex items-center w-full max-w-[434px] pl-5 pr-1.5 py-1.5">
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

      <div className="max-w-[1280px] mx-auto w-full mt-8 lg:mt-12 flex flex-col gap-4">
        <div className="relative flex items-center gap-6">
          {(['Destinations', 'Activities'] as const).map((tab) => (
            <button
              key={tab}
              ref={(el) => { tabRefs.current[tab] = el }}
              className={`pb-1 text-[14px] border-b-[3px] border-transparent ${
                activeTab === tab ? 'text-gray-900' : 'text-gray-500'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
          <span
            className="absolute bottom-0 h-[3px] bg-yellow rounded-full transition-all duration-300 ease-out"
            style={{ left: indicator.left, width: indicator.width }}
          />
        </div>
        <div className="relative">
          <div ref={scrollRef} className="flex gap-4 w-full overflow-x-hidden scroll-smooth">
            {slides.map((slide) => {
              const href = 'href' in slide ? slide.href : undefined
              const content = (
                <>
                  <img src={slide.src} alt={slide.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-white text-[14px]">{slide.name}</span>
                </>
              )
              const className = "group w-[169px] h-[120px] shrink-0 rounded-lg relative overflow-hidden bg-gray-200 block"
              return href ? (
                <Link key={slide.name} to={href} className={className}>{content}</Link>
              ) : (
                <div key={slide.name} className={className}>{content}</div>
              )
            })}
          </div>
          {canScrollPrev && (
            <button
              onClick={scrollPrev}
              aria-label="Previous slides"
              className="absolute left-1 lg:-left-6 top-10 bg-white rounded-full p-2.5 lg:p-3.5 shadow-[0_0_6px_rgba(0,0,0,0.16)] text-gray-900"
            >
              <CaretLeftIcon />
            </button>
          )}
          <button
            onClick={scrollNext}
            aria-label="Next slides"
            className="absolute right-1 lg:-right-6 top-10 bg-white rounded-full p-2.5 lg:p-3.5 shadow-[0_0_6px_rgba(0,0,0,0.16)] text-gray-900"
          >
            <CaretRightIcon />
          </button>
        </div>
      </div>
    </section>
  )
}
