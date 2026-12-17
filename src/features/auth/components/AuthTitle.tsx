// Forma tepasidagi katta sarlavha va izoh matni.
export default function AuthTitle({title, text}: { title: string, text: string }) {
  return <div className="flex flex-col gap-[10px]">
    <h2 className="m-0 font-serif text-[44px] leading-none font-normal tracking-[-0.02em] md:text-[54px]">{title}</h2>
    <p className="m-0 text-[16px] text-[#5C5C64]">{text}</p>
  </div>
}
