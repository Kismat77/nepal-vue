import imgTrekHimalaya from '../assets/images/ways-trek-himalaya.webp'
import imgCitiesFestivals from '../assets/images/ways-cities-festivals.webp'
import imgWildNepal from '../assets/images/ways-wild-nepal.webp'
import imgSacredJourneys from '../assets/images/ways-sacred-journeys.webp'
import imgBeyondTrail from '../assets/images/ways-beyond-trail.webp'

const gradient = 'linear-gradient(359.5deg, rgba(0,0,0,0.8) 0.28%, rgba(0,0,0,0.56) 21.78%, rgba(102,102,102,0) 42.08%)'

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-teal text-white text-[12px] font-bold px-2.5 py-[3px] rounded self-start">
      {children}
    </span>
  )
}

export default function SeasonalSection() {
  return (
    <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">Ways to see Nepal</h2>
            <p className="text-gray-600 text-[16px]">Different ways to see Nepal</p>
          </div>
          <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-gray-700 shrink-0">
            Explore All
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </a>
        </div>

        {/* Image grid */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 lg:h-[700px]">

          {/* Big left card */}
          <div className="relative w-full lg:w-[628px] h-[320px] sm:h-[400px] lg:h-auto shrink-0 rounded-lg overflow-hidden flex items-end p-5 sm:p-8">
            <img src={imgTrekHimalaya} alt="Trek the Himalaya" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ backgroundImage: gradient }} />
            <div className="relative flex flex-col gap-2">
              <Tag>From 2 days · best Oct–Nov &amp; Mar–Apr</Tag>
              <div className="flex flex-col gap-2">
                <p className="text-white text-[22px] sm:text-[25px] font-bold leading-[1.2]">Trek the Himalaya</p>
                <p className="text-gray-100 text-[16px]">Every walk from a ridge stroll to Everest, sortable by days and difficulty.</p>
              </div>
            </div>
          </div>

          {/* Right: 2 columns of 2 cards */}
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 flex-1 lg:h-full">

            {/* Column 1 */}
            <div className="flex flex-col gap-4 lg:gap-6 flex-1">
              <div className="relative h-[260px] sm:h-[299px] shrink-0 rounded-lg overflow-hidden flex items-end px-5 py-6">
                <img src={imgCitiesFestivals} alt="Cities & Festivals" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ backgroundImage: gradient }} />
                <div className="relative flex flex-col gap-1">
                  <Tag>7 UNESCO sites, on most months</Tag>
                  <p className="text-white text-[18px] font-bold leading-[1.2]">Cities &amp; Festivals</p>
                  <p className="text-gray-100 text-[12px]">The medieval squares and the festival calendar that brings them alive.</p>
                </div>
              </div>
              <div className="relative h-[220px] lg:h-auto lg:flex-1 rounded-lg overflow-hidden flex items-end px-5 py-6">
                <img src={imgWildNepal} alt="Wild Nepal" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ backgroundImage: gradient }} />
                <div className="relative flex flex-col gap-1">
                  <Tag>Rhino &amp; tiger · rivers grade III–V</Tag>
                  <p className="text-white text-[18px] font-bold leading-[1.2]">Wild Nepal</p>
                  <p className="text-gray-100 text-[12px]">Jungle safaris, whitewater rivers, and the big lakes.</p>
                </div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-4 lg:gap-6 flex-1">
              <div className="relative h-[260px] sm:h-[418px] shrink-0 rounded-lg overflow-hidden flex items-end px-5 py-6">
                <img src={imgSacredJourneys} alt="Sacred Journeys" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ backgroundImage: gradient }} />
                <div className="relative flex flex-col gap-1">
                  <Tag>Pilgrim trails &amp; meditation retreats</Tag>
                  <p className="text-white text-[18px] font-bold leading-[1.2]">Sacred Journeys</p>
                  <p className="text-gray-100 text-[12px]">Pilgrim routes and places built for slowing down — Muktinath, Pashupatinath, Lumbini, Gosaikunda.</p>
                </div>
              </div>
              <div className="relative h-[220px] lg:h-auto lg:flex-1 rounded-lg overflow-hidden flex items-end px-5 py-6">
                <img src={imgBeyondTrail} alt="Beyond the Trail" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ backgroundImage: gradient }} />
                <div className="relative flex flex-col gap-1">
                  <Tag>Go before everyone else does</Tag>
                  <p className="text-white text-[18px] font-bold leading-[1.2]">Beyond the Trail</p>
                  <p className="text-gray-100 text-[12px]">The underrated places most travelers miss — Rara, Tsum Valley, Ilam, Khaptad, Tansen.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
