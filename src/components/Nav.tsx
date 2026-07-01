const navLinks = [
  { label: 'Destinations', hasDropdown: true },
  { label: 'Trips & Tours', hasDropdown: true },
  { label: 'Activities', hasDropdown: true },
  { label: 'About', hasDropdown: false },
  { label: 'Contact Us', hasDropdown: false },
  { label: 'Blog', hasDropdown: false },
]

export default function Nav() {
  return (
    <nav className="bg-white border-b border-gray-200 h-[65px] flex items-center justify-between px-20">
      <div className="text-gray-900 font-bold text-xl">
        Nepal<span className="text-teal">Vue</span>
      </div>
      <div className="flex items-center gap-1">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href="#"
            className="font-['DM_Sans'] font-medium text-[14px] text-gray-900 px-3 py-1.5 rounded-lg hover:bg-gray-100 flex items-center gap-1"
          >
            {link.label}
            {link.hasDropdown && <span className="text-gray-500 text-xs">▾</span>}
          </a>
        ))}
      </div>
      <button className="bg-yellow rounded-full px-5 py-3 font-bold text-[14px] text-gray-900">
        Contact Us
      </button>
    </nav>
  )
}
