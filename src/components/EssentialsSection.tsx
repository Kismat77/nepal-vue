function FileTextIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  )
}

function ShieldCheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2 4 5v6c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V5z" />
      <polyline points="9 12 11 14 15 9.5" />
    </svg>
  )
}

function BusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <line x1="8" y1="4" x2="8" y2="10" />
      <line x1="16" y1="4" x2="16" y2="10" />
      <line x1="6" y1="16" x2="6" y2="18" />
      <line x1="18" y1="16" x2="18" y2="18" />
      <circle cx="7.5" cy="18.5" r="1.5" />
      <circle cx="16.5" cy="18.5" r="1.5" />
    </svg>
  )
}

function HeartbeatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      <polyline points="3.5 12.5 7 12.5 9 8.5 12 15.5 14 9.5 15 12.5 20.5 12.5" />
    </svg>
  )
}

function WifiHighIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.55a11 11 0 0 1 14.08 0" />
      <path d="M1.42 9a16 16 0 0 1 21.16 0" />
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
      <line x1="12" y1="20" x2="12.01" y2="20" />
    </svg>
  )
}

const cards = [
  {
    icon: FileTextIcon,
    title: 'Visas & entry',
    text: 'Most nationalities get a tourist visa on arrival at Tribhuvan International Airport. 15-day and 30-day options available. Indian and Chinese citizens have separate arrangements.',
    cta: 'Visa details',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Permits (TIMS & park fees)',
    text: 'Trekking areas require a TIMS card and often a national park permit. Everest and Annapurna regions each have their own permit fees.',
    cta: 'Permit guide',
  },
  {
    icon: BusIcon,
    title: 'Getting around',
    text: 'Domestic flights connect Kathmandu to Pokhara, Lukla, and Bharatpur. Tourist buses run Kathmandu–Pokhara. For remote regions, chartered jeep or flight is the norm.',
    cta: 'Transport overview',
  },
  {
    icon: HeartbeatIcon,
    title: 'Health & altitude',
    text: 'Altitude sickness is the main risk above 3,000 m. Acclimatize slowly, stay hydrated, and ascend no more than 400 m per day. Diamox is available in Kathmandu pharmacies.',
    cta: 'Health checklist',
  },
  {
    icon: WifiHighIcon,
    title: 'Money & connectivity',
    text: 'ATMs in Kathmandu and Pokhara. Teahouses along major treks accept cash only. Buy a local SIM (NTC or Ncell) at the airport. Mobile data works in most trekking hubs.',
    cta: 'Practical tips',
  },
]

export default function EssentialsSection() {
  return (
    <section className="border-t border-gray-200 pt-10 sm:pt-12 lg:pt-[65px] pb-10 sm:pb-12 lg:pb-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">
        <div className="max-w-[620px] flex flex-col gap-4">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">Know before you go</h2>
          <p className="text-gray-600 text-[16px]">The practical stuff, sorted before you land — visas, permits, altitude, money, and getting around.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-stretch">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <div key={card.title} className="bg-white border border-black/8 rounded-lg p-[25px] flex flex-col gap-3 transition-shadow duration-300 hover:shadow-lg">
                <div className="w-9 h-9 shrink-0 bg-gray-100 rounded-lg flex items-center justify-center text-teal">
                  <Icon />
                </div>
                <div className="font-bold text-[14px] text-gray-900">{card.title}</div>
                <p className="line-clamp-4 text-[14px] text-gray-500 leading-relaxed">{card.text}</p>
                <hr className="border-t border-gray-200 w-full" />
                <a href="#" className="flex items-center gap-1 text-teal font-bold text-[12px]">
                  {card.cta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
