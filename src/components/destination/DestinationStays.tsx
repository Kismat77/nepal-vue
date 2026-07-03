function MapPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export interface Stay {
  image: string
  name: string
  location: string
  price: string
}

interface DestinationStaysProps {
  title: string
  subtitle: string
  stays: Stay[]
}

export default function DestinationStays({ title, subtitle, stays }: DestinationStaysProps) {
  return (
    <section className="border-t border-gray-200 py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">{title}</h2>
            <p className="text-gray-600 text-[16px] max-w-[448px]">{subtitle}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stays.map((stay) => (
            <div key={stay.name} className="group bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-lg">
              <div className="h-[180px] relative shrink-0 w-full overflow-hidden">
                <img src={stay.image} alt={stay.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="p-4 flex flex-col gap-2">
                <p className="text-[16px] font-bold text-gray-900 leading-[1.2]">{stay.name}</p>
                <div className="flex items-center gap-1.5 text-gray-600">
                  <MapPinIcon />
                  <span className="text-[12px]">{stay.location}</span>
                </div>
                <div className="flex flex-col mt-1">
                  <span className="text-[12px] text-gray-600">From</span>
                  <span className="text-[18px] font-bold text-gray-900 leading-[1.2]">{stay.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
