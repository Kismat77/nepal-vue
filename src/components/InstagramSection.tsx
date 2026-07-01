const photos = [
  { likes: '3,980', comments: '150', reposts: '1,876' },
  { likes: '7,310', comments: '320', reposts: '3,102' },
  { likes: '6,540', comments: '280', reposts: '2,990' },
  { likes: '4,215', comments: '180', reposts: '1,654' },
  { likes: '8,120', comments: '400', reposts: '3,455' },
]

export default function InstagramSection() {
  return (
    <section className="pt-[65px] pb-16 px-20">
      <div className="max-w-[1280px] mx-auto w-full">
        <div className="flex items-end justify-between mb-6">
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 text-gray-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span className="font-bold text-[16px] text-gray-900">@nepalvue</span>
            <span className="text-[14px] text-gray-500">Tag #NepalVue to be featured.</span>
          </div>
          <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-gray-700">View All →</a>
        </div>
        <div className="flex gap-6">
          {photos.map((photo, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="w-[236.8px] h-[333px] rounded-lg bg-gray-200 object-cover" />
              <div className="flex gap-4 text-[14px] text-gray-700">
                <div className="flex items-center gap-1">
                  <span>♥</span>
                  <span>{photo.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>💬</span>
                  <span>{photo.comments}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>🔁</span>
                  <span>{photo.reposts}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
