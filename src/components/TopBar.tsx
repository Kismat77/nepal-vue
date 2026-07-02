function CaretDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

export default function TopBar() {
  return (
    <div className="bg-white border-b border-black/8 h-[33px] flex items-center justify-end gap-5 px-4 sm:px-6 lg:px-20">
      <div className="flex items-center gap-1 text-[12px] text-gray-500 cursor-pointer">
        <span>USD</span>
        <CaretDownIcon />
      </div>
      <div className="flex items-center gap-1 text-[12px] text-gray-500 cursor-pointer">
        <GlobeIcon />
        <span>EN</span>
        <CaretDownIcon />
      </div>
    </div>
  )
}
