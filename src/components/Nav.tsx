import logoSrc from '../assets/logo-dark.svg'

const navLinks = [
  { label: 'Destinations', hasDropdown: true },
  { label: 'Trips & Tours', hasDropdown: true },
  { label: 'Activities', hasDropdown: true },
  { label: 'About', hasDropdown: false },
  { label: 'Contact Us', hasDropdown: false },
  { label: 'Blog', hasDropdown: false },
]

function CaretDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function PhoneCallIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

export default function Nav() {
  return (
    <nav className="bg-white border-b border-black/8 h-[65px] flex items-center justify-between px-20">
      <img src={logoSrc} alt="NepalVue" className="h-8 w-auto" />
      <div className="flex items-center gap-1">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href="#"
            className="font-['DM_Sans'] font-medium text-[14px] text-gray-900 px-3 py-1.5 rounded-lg hover:bg-gray-100 flex items-center gap-1"
          >
            {link.label}
            {link.hasDropdown && <CaretDownIcon />}
          </a>
        ))}
      </div>
      <button className="flex items-center gap-1.5 bg-yellow rounded-full px-5 py-3 font-bold text-[14px] text-gray-900">
        Contact Us
        <PhoneCallIcon />
      </button>
    </nav>
  )
}
