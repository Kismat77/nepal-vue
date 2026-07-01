const features = [
  {
    icon: '📅',
    title: 'Best times to visit',
    text: "From rhino safaris in Chitwan to high passes in Mustang, we map each region's peak window.",
  },
  {
    icon: '⏰',
    title: "What 'season' means here",
    text: "'Spring' covers February to May. We tell you which months match your pace.",
  },
  {
    icon: '★',
    title: 'Crowds vs quiet',
    text: 'Dashain crowds or empty trails — we flag both so you can choose.',
  },
]

export default function SeasonComparisonSection() {
  return (
    <section className="py-16 px-20">
      <div className="max-w-[1280px] mx-auto w-full">
        <div className="flex items-end justify-between mb-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-[40px] font-bold leading-[1.2] text-gray-900">Compare the seasons</h2>
            <p className="text-gray-600 text-[16px]">The same valley is unforgettable in October and in March</p>
          </div>
        </div>

        <div className="relative w-full h-[640px] rounded-xl overflow-hidden flex">
          <div className="flex-1 bg-gray-200" />
          <div className="flex-1 bg-gray-100" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-white/50" />
          <button
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[68px] h-[68px] bg-white rounded-full flex items-center justify-center shadow-lg text-xl"
            aria-label="Drag to compare"
          >
            ↔
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-10">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col gap-3">
              <div className="text-2xl">{f.icon}</div>
              <div className="font-bold text-[16px] text-gray-900">{f.title}</div>
              <p className="text-[14px] text-gray-600 leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
