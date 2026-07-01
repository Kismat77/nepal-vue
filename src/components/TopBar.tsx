export default function TopBar() {
  return (
    <div className="bg-white border-b border-gray-200 h-[33px] flex items-center justify-end px-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 text-xs text-gray-500 cursor-pointer">
          <span>USD</span>
          <span>▾</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500 cursor-pointer">
          <span>🇳🇵</span>
          <span>EN</span>
          <span>▾</span>
        </div>
      </div>
    </div>
  )
}
