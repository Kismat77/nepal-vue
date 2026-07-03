export interface Place {
  image: string
  name: string
  tag: string
}

interface DestinationPlacesProps {
  title: string
  subtitle: string
  places: Place[]
}

const gradient = 'linear-gradient(to top, rgba(27,25,22,0.82) 0%, rgba(27,25,22,0.2) 50%, rgba(0,0,0,0) 75%)'

export default function DestinationPlaces({ title, subtitle, places }: DestinationPlacesProps) {
  return (
    <section className="bg-gray-900 py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-white">{title}</h2>
            <p className="text-gray-100 text-[14px]">{subtitle}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-[22px]">
          {places.map((place) => (
            <div key={place.name} className="group relative rounded-lg overflow-hidden flex flex-col justify-end p-4 min-h-[250px]">
              <img src={place.image} alt={place.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0" style={{ backgroundImage: gradient }} />
              <div className="relative flex flex-col gap-1">
                <p className="text-white text-[25px] font-bold leading-[1.2]">{place.name}</p>
                <p className="text-white/70 text-[14px]">{place.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
