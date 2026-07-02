import logoSrc from '../assets/logo-light.svg'

const footerLinks = [
  {
    title: 'Destinations',
    links: ['Kathmandu Valley', 'Everest Region', 'Annapurna', 'Mustang', 'Pokhara', 'Chitwan'],
  },
  {
    title: 'Activities',
    links: ['Trekking', 'Climbing', 'Wildlife safaris', 'Cultural tours', 'Rafting', 'Yoga retreats'],
  },
  {
    title: 'Itineraries',
    links: ['7-day first-timer', 'Everest Base Camp', 'Annapurna Circuit', 'Himalaya & heritage', 'Family Nepal', 'Luxury lodges'],
  },
  {
    title: 'Stories',
    links: ['Destinations', 'Trekking guides', 'Food & drink', 'Culture & festivals', 'Practical advice', 'Photo essays'],
  },
  {
    title: 'Travel essentials',
    links: ['Visas & entry', 'Permits', 'Getting around', 'Health & altitude', 'Money & sim', 'Best time to visit'],
  },
  {
    title: 'Company',
    links: ['About NepalVue', 'How we work', 'Work with us', 'Contact', 'Press'],
  },
]

export default function SiteFooter() {
  return (
    <footer className="bg-gray-900 pt-10 sm:pt-12 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 pb-6 border-b border-white/10">
          <div>
            <img src={logoSrc} alt="NepalVue" className="h-8 w-auto" />
            <p className="text-gray-200 text-[14px] max-w-[320px] mt-4">
              Your guide to where to go and what to do in Nepal — curated by people who live here.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-white/40" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </button>
            <button className="w-9 h-9 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-white/40" aria-label="X (Twitter)">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </button>
            <button className="w-9 h-9 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-white/40" aria-label="YouTube">
              <svg width="16" height="12" viewBox="0 0 24 17" fill="currentColor">
                <path d="M23.495 2.656A3.015 3.015 0 0 0 21.38.528C19.505 0 12 0 12 0S4.495 0 2.62.528A3.015 3.015 0 0 0 .505 2.656 31.706 31.706 0 0 0 0 8.5a31.706 31.706 0 0 0 .505 5.844 3.015 3.015 0 0 0 2.115 2.128C4.495 17 12 17 12 17s7.505 0 9.38-.528a3.015 3.015 0 0 0 2.115-2.128A31.706 31.706 0 0 0 24 8.5a31.706 31.706 0 0 0-.505-5.844zM9.6 12.143V4.857L15.818 8.5 9.6 12.143z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8 py-6">
          {footerLinks.map((col) => (
            <div key={col.title}>
              <div className="text-gray-200 text-[12px] font-bold uppercase mb-2">{col.title}</div>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-200 text-[14px] hover:text-white">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-6 border-t border-white/10 text-gray-200 text-[12px] pb-8">
          <p>© 2026 NepalVue. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">Privacy policy</a>
            <a href="#" className="hover:text-white">Terms of use</a>
            <a href="#" className="hover:text-white">Cookie settings</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
