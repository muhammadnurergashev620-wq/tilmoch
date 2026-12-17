// Qora fondagi yuguruvchi qator: oxirgi qo'shilgan so'zlar (uzluksiz aylanishi uchun ikki marta yoziladi).
import type {Word} from "../../words/types.ts";

export default function Marquee({words}: { words: Word[] }) {
  if (words.length === 0) return null;
  const doubled = [...words, ...words];

  return <div className="overflow-hidden bg-[#15151A] py-[22px]" aria-hidden="true">
    <div className="bp-marq flex w-max items-center gap-11">
      {doubled.map((word, index) => (
        <span key={index} className="flex items-center gap-11 font-serif text-[32px] leading-none text-[#F4F1EA] italic md:text-[40px]">
          {word.value}<span className="size-[10px] rounded-full bg-[#FF6A4A]"></span>
        </span>
      ))}
    </div>
  </div>
}
