export default function SeasonalSection() {
  return (
    <section className="py-16 px-20">
      <div className="max-w-[1280px] mx-auto w-full">
        <div className="flex items-end justify-between mb-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-[40px] font-bold leading-[1.2] text-gray-900">Best time to visit Nepal</h2>
            <p className="text-gray-600 text-[16px]">Select a month to see which destinations are at their best</p>
          </div>
          <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-gray-700">View All →</a>
        </div>

        <div className="flex gap-6">
          <div className="w-[628px] h-[700px] rounded-lg bg-gray-200 shrink-0" />
          <div className="grid grid-cols-2 gap-6 w-[628px] h-[700px]">
            <div className="rounded-lg bg-gray-200" />
            <div className="rounded-lg bg-gray-200" />
            <div className="rounded-lg bg-gray-200" />
            <div className="rounded-lg bg-gray-200" />
          </div>
        </div>
      </div>
    </section>
  )
}
