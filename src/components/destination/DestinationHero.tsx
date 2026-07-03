import { Link } from 'react-router-dom'

function CaretRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

interface DestinationHeroProps {
  image: string
  name: string
  subtitle: string
  tags: string[]
}

export default function DestinationHero({ image, name, subtitle, tags }: DestinationHeroProps) {
  return (
    <section className="pt-8 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto relative h-[280px] sm:h-[400px] lg:h-[540px] rounded-2xl overflow-hidden">
        <img src={image} alt={name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/[0.82] via-black/[0.38] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1 text-white text-[14px] font-medium font-['DM_Sans']">
              <Link to="/" className="hover:underline">Destinations</Link>
              <CaretRightIcon />
              <span>{name}</span>
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="text-white text-[28px] sm:text-[36px] lg:text-[49px] font-bold leading-[1.2]">{name}</h1>
              <p className="text-white text-[15px] sm:text-[17px] leading-[1.5] max-w-[560px]">{subtitle}</p>
            </div>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {tags.map((tag) => (
              <span key={tag} className="bg-[rgba(27,25,22,0.7)] border border-gray-500 rounded-[36px] px-2.5 py-1 text-[12px] text-white/85 whitespace-nowrap">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
