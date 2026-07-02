import imgAnnapurnaCircuit from '../assets/images/blog-annapurna-circuit.webp'
import imgKathmanduHistory from '../assets/images/blog-kathmandu-history.webp'
import imgPackingHimalaya from '../assets/images/blog-packing-himalaya.webp'
import imgChitwanRhino from '../assets/images/blog-chitwan-rhino.webp'

const posts = [
  {
    image: imgAnnapurnaCircuit,
    tag: 'Adventure',
    title: 'Annapurna Circuit: A Guide for First-Time Trekkers',
    readTime: '12 min read',
  },
  {
    image: imgKathmanduHistory,
    tag: 'Culture',
    title: 'The Living History of the Kathmandu Valley',
    readTime: '8 min read',
  },
  {
    image: imgPackingHimalaya,
    tag: 'Tips',
    title: 'Packing Essentials: What You Actually Need in the Himalaya',
    readTime: '10 min read',
  },
  {
    image: imgChitwanRhino,
    tag: 'Wildlife',
    title: 'In Search of the One-Horned Rhino in Chitwan',
    readTime: '6 min read',
  },
]

export default function BlogSection() {
  return (
    <section className="border-t border-gray-200 px-4 sm:px-6 lg:px-20 py-10 sm:py-12 lg:py-16">
      <div className="max-w-[1280px] mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">Insights from the roof of the world</h2>
            <p className="text-gray-600 text-[16px]">Travel stories you might be interested in</p>
          </div>
          <a href="#" className="flex items-center gap-1 text-[14px] font-bold text-gray-700 shrink-0">
            Explore All
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post) => (
            <article key={post.title} className="group flex flex-col gap-4">
              <div className="w-full h-[180px] rounded-lg overflow-hidden bg-gray-200">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="flex flex-col gap-2">
                <span className="bg-yellow px-2.5 py-1 rounded text-[12px] font-bold text-gray-900 self-start">
                  {post.tag}
                </span>
                <h3 className="text-[16px] font-bold text-gray-900 leading-[1.2]">{post.title}</h3>
                <div className="flex items-center gap-1.5 text-[12px] text-gray-500">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
