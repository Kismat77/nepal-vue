const cards = [
  {
    icon: '📄',
    title: 'Visas & entry',
    text: 'Most nationalities get a tourist visa on arrival at Kathmandu airport. 15-day and 30-day options available, extendable in Kathmandu.',
    cta: 'Read the visa guide →',
  },
  {
    icon: '🛡',
    title: 'Safety & insurance',
    text: 'Nepal is generally safe for travellers. Trek with a licensed guide, get comprehensive travel insurance, and register with your embassy.',
    cta: 'Safety checklist →',
  },
  {
    icon: '🚌',
    title: 'Getting around',
    text: 'Domestic flights connect major hubs. Buses serve most routes. In Kathmandu, taxis and ride apps work well. Renting a bike is popular.',
    cta: 'Transport guide →',
  },
  {
    icon: '❤️',
    title: 'Health & altitude',
    text: 'Acclimatise properly above 3,000m. Carry altitude sickness medication, stay hydrated, and ascend no faster than 500m/day above base.',
    cta: 'Health checklist →',
  },
  {
    icon: '📶',
    title: 'Connectivity',
    text: 'SIM cards from Ncell or NTC available at the airport. Good 4G in cities. WiFi in most lodges on popular trekking routes.',
    cta: 'SIM card guide →',
  },
]

export default function EssentialsSection() {
  return (
    <section className="pt-[65px] pb-16 px-20">
      <div className="max-w-[1280px] mx-auto w-full">
        <div className="flex items-end justify-between mb-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-[40px] font-bold leading-[1.2] text-gray-900">Travel essentials</h2>
            <p className="text-gray-600 text-[16px]">Everything you need to plan your Nepal trip</p>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-6">
          {cards.map((card) => (
            <div key={card.title} className="flex flex-col gap-3">
              <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
                {card.icon}
              </div>
              <div className="font-bold text-[14px] text-gray-900">{card.title}</div>
              <p className="text-[14px] text-gray-600 leading-relaxed">{card.text}</p>
              <hr className="border-t border-gray-200 my-1" />
              <a href="#" className="text-teal font-bold text-[14px]">{card.cta}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
