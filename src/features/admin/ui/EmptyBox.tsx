// Bo'sh holat: ro'yxatda hech narsa bo'lmasa ko'rsatiladi.
export default function EmptyBox({title, text}: { title: string, text: string }) {
  return <div className="flex flex-col gap-2 rounded-[22px] border-[1.5px] border-dashed border-[#6B6B73] px-7 py-10">
    <span className="font-serif text-[32px] leading-none md:text-[40px]">{title}</span>
    <span className="text-[15px] text-[#4A4A52]">{text}</span>
  </div>
}
