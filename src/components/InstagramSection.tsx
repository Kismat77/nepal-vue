import imgFood from '../assets/images/instagram-food.jpg'
import imgShivaStatue from '../assets/images/instagram-shiva-statue.jpg'
import imgRadish from '../assets/images/instagram-radish.jpg'
import imgCelebrities from '../assets/images/instagram-celebrities.jpg'
import imgSnow from '../assets/images/instagram-snow.jpg'

const photos = [
  { image: imgFood, likes: '3,980', comments: '150', reposts: '1,876' },
  { image: imgShivaStatue, likes: '7,310', comments: '320', reposts: '3,102' },
  { image: imgRadish, likes: '6,540', comments: '280', reposts: '2,990' },
  { image: imgCelebrities, likes: '4,215', comments: '180', reposts: '1,654' },
  { image: imgSnow, likes: '8,120', comments: '400', reposts: '3,455' },
]

function InstagramLogoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function ChatCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  )
}

function RepeatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 1 21 5 17 9" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  )
}

export default function InstagramSection() {
  return (
    <section className="border-t border-gray-200 pt-10 sm:pt-12 lg:pt-[65px] pb-10 sm:pb-12 lg:pb-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">Nepal, from the feed</h2>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1 text-gray-600">
                <InstagramLogoIcon />
                <span className="text-[16px]">@nepalvue</span>
              </div>
              <span className="text-[14px] text-gray-600">Tag #NepalVue to be featured.</span>
            </div>
          </div>
          <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-gray-700 shrink-0">
            Follow Us
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </a>
        </div>

        {/* Photos */}
        <div className="flex gap-4 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {photos.map((photo, i) => (
            <div key={i} className="group flex flex-col gap-4 w-[60%] sm:w-[220px] lg:w-auto lg:flex-1 shrink-0 snap-start">
              <div className="h-[280px] sm:h-[333px] w-full relative rounded-lg overflow-hidden">
                <img src={photo.image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="flex gap-3 text-[14px] text-gray-600">
                <div className="flex items-center gap-1">
                  <HeartIcon />
                  <span>{photo.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <ChatCircleIcon />
                  <span>{photo.comments}</span>
                </div>
                <div className="flex items-center gap-1">
                  <RepeatIcon />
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
