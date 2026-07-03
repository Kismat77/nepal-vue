export interface SeasonWindow {
  months: string
  label: string
  text: string
  isBest?: boolean
}

interface DestinationBestTimeProps {
  title: string
  subtitle: string
  seasons: SeasonWindow[]
}

export default function DestinationBestTime({ title, subtitle, seasons }: DestinationBestTimeProps) {
  return (
    <section className="border-t border-gray-200 py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">{title}</h2>
          <p className="text-gray-600 text-[16px] max-w-[448px]">{subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {seasons.map((season) => (
            <div
              key={season.months}
              className={`relative flex flex-col gap-2 rounded-[14px] px-[21px] py-[25px] ${
                season.isBest ? 'bg-white border-2 border-yellow' : 'bg-white border border-gray-200'
              }`}
            >
              <div className="flex flex-col gap-1">
                <p className="text-[18px] font-bold text-gray-900">{season.months}</p>
                <p className="text-[14px] font-bold text-gray-500">{season.label}</p>
              </div>
              <p className="text-[14px] text-gray-600 leading-[1.5]">{season.text}</p>
              {season.isBest && (
                <div className="absolute -top-px right-3.5 bg-yellow rounded-b-lg px-2.5 py-[3px]">
                  <span className="text-[10px] font-bold text-gray-900">BEST TIME</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
