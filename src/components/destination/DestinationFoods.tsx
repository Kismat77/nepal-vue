function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export interface Eatery {
  image: string
  name: string
  location: string
  rating: string
  tags: string[]
}

interface DestinationFoodsProps {
  title: string
  subtitle: string
  eateries: Eatery[]
}

export default function DestinationFoods({ title, subtitle, eateries }: DestinationFoodsProps) {
  return (
    <section className="border-t border-gray-200 py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">{title}</h2>
          <p className="text-gray-600 text-[16px] max-w-[448px]">{subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {eateries.map((eatery) => (
            <div key={eatery.name} className="group bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-lg">
              <div className="h-[180px] relative shrink-0 w-full overflow-hidden">
                <img src={eatery.image} alt={eatery.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute top-4 left-4 bg-[rgba(27,25,22,0.7)] border border-[#918d89] rounded-[36px] px-[10px] py-[4px] flex items-center gap-1 text-yellow">
                  <span className="text-white text-[12px] font-bold">{eatery.rating}</span>
                  <StarIcon />
                </div>
              </div>
              <div className="p-4 flex flex-col gap-2">
                <p className="text-[16px] font-bold text-gray-900 leading-[1.2]">{eatery.name}</p>
                <div className="flex items-center gap-1.5 text-gray-600">
                  <MapPinIcon />
                  <span className="text-[12px]">{eatery.location}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-1">
                  {eatery.tags.map((tag) => (
                    <span key={tag} className="bg-gray-100 border border-gray-200 rounded px-[9px] py-1 text-[12px] text-gray-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
