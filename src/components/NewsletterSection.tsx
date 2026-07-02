export default function NewsletterSection() {
  return (
    <section className="border-t border-b border-gray-200 py-10 sm:py-12 lg:py-[65px]">
      <div className="max-w-[580px] mx-auto flex flex-col items-center gap-6 text-center px-4 sm:px-6">
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900 leading-[1.2]">Nepal, in your inbox</h2>
          <p className="text-gray-500 text-[14px]">
            Hidden trails, festivals, and the stories behind them — one email a week, no noise.
          </p>
        </div>
        <form className="flex w-full max-w-[434px] border border-gray-200 rounded-full overflow-hidden pl-6 pr-2 py-2 bg-white" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            className="flex-1 text-[14px] text-gray-500 bg-transparent outline-none placeholder:text-gray-500"
            placeholder="Your Email Address"
          />
          <button type="submit" className="flex items-center gap-1.5 bg-yellow px-5 py-3 rounded-full font-bold text-[14px] text-gray-900 shrink-0">
            Subscribe
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </form>
        <p className="text-[14px] text-gray-500">No spam, ever. Unsubscribe any time.</p>
      </div>
    </section>
  )
}
