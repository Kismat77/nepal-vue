export default function NewsletterSection() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-[580px] mx-auto flex flex-col items-center gap-6 text-center px-6">
        <h2 className="text-[40px] font-bold text-gray-900 leading-[1.2]">Nepal, in your inbox</h2>
        <p className="text-gray-600 text-[16px]">
          Hidden trails, festivals, and the stories behind the hills.
        </p>
        <form className="flex w-[434px] border border-gray-200 rounded-full overflow-hidden pl-6 pr-2 py-2 bg-white" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            className="flex-1 text-[14px] text-gray-500 bg-transparent outline-none placeholder:text-gray-500"
            placeholder="Your email address"
          />
          <button type="submit" className="bg-yellow px-6 py-2 rounded-full font-bold text-[14px] text-gray-900 shrink-0">
            Subscribe →
          </button>
        </form>
        <p className="text-[12px] text-gray-500">No spam, ever. Unsubscribe any time.</p>
      </div>
    </section>
  )
}
