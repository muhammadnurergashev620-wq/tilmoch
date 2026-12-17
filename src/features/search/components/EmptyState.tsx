// Natija bo'lmaganda ko'rsatiladigan katta matn.
export default function EmptyState({title, text}: { title: string, text: string }) {
  return <div className="flex flex-col items-center gap-3 px-4 py-[56px] text-center md:py-[72px]">
    <span className="font-serif text-[40px] leading-none md:text-[56px]">{title}</span>
    <span className="text-[16px] text-[#4A4A52]">{text}</span>
  </div>
}
