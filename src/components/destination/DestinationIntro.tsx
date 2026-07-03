interface DestinationIntroProps {
  title: string
  paragraphs: string[]
  image: string
  imageCaption: string
}

export default function DestinationIntro({ title, paragraphs, image, imageCaption }: DestinationIntroProps) {
  return (
    <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto w-full flex flex-col lg:flex-row gap-8 lg:gap-20 items-center">
        <div className="flex-1 flex flex-col gap-4">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-[1.2] text-gray-900">{title}</h2>
          {paragraphs.map((p, i) => (
            <p key={i} className="text-[16px] leading-[1.5] text-gray-600">{p}</p>
          ))}
        </div>
        <div className="flex flex-col items-center gap-4 shrink-0">
          <img src={image} alt={imageCaption} className="w-full lg:w-[519px] h-[240px] sm:h-[320px] lg:h-[388px] object-cover rounded-2xl" />
          <p className="text-[12px] text-gray-500 text-center">{imageCaption}</p>
        </div>
      </div>
    </section>
  )
}
