function CaretRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

export interface Activity {
  image: string
  name: string
  duration: string
  price: string
}

interface DestinationActivitiesProps {
  title: string
  subtitle: string
  activities: Activity[]
}

export default function DestinationActivities({ title, subtitle, activities }: DestinationActivitiesProps) {
  return (
    <section className="border-t border-gray-200 py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">{title}</h2>
          <p className="text-gray-600 text-[16px] max-w-[448px]">{subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity) => (
            <div key={activity.name} className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-lg">
              <div className="h-[180px] relative shrink-0 w-full overflow-hidden">
                <img src={activity.image} alt={activity.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="absolute top-4 left-4 bg-[rgba(27,25,22,0.7)] border border-[#918d89] rounded-[36px] px-[10px] py-[4px]">
                <span className="text-white text-[12px] font-bold">{activity.duration}</span>
              </div>
              <div className="p-4 flex flex-col gap-4">
                <p className="text-[16px] font-bold text-gray-900 leading-[1.2]">{activity.name}</p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[12px] text-gray-600">From</span>
                    <span className="text-[18px] font-bold text-gray-900 leading-[1.2]">{activity.price}</span>
                  </div>
                  <button className="bg-gray-900 text-white text-[14px] font-bold rounded-full px-5 py-3 flex items-center gap-1.5">
                    View Trip
                    <CaretRightIcon />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
