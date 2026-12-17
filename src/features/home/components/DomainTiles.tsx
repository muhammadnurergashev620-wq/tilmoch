// "Mavzu bo'yicha" kartalari (bento ko'rinishi). Mavzu bo'yicha filtr backendda yo'q, kartalar bosilmaydi.
import type {Domain} from "../../words/types.ts";

const colors = ['#F0D98B', '#C9BDE6', '#F2B8A8', '#F4C9D6', '#AFC8E6', '#F6C99A', '#BFD1B8'];
const places = ['col-span-2 row-span-2 lg:[grid-area:1/1/3/3]', 'lg:[grid-area:1/3/2/5]', 'lg:[grid-area:1/5/2/7]',
  'lg:[grid-area:2/3/3/4]', 'lg:[grid-area:2/4/3/5]', 'lg:[grid-area:2/5/3/6]', 'lg:[grid-area:2/6/3/7]'];

export default function DomainTiles({domains}: { domains: Domain[] }) {
  return <div className="grid auto-rows-[140px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:grid-rows-[200px_200px]">
    {domains.slice(0, 7).map((domain, index) => (
      <div key={domain.id} className={`relative overflow-hidden rounded-[24px] border-[1.5px] border-[#15151A] text-[#15151A] ${places[index]}`}
           style={{background: colors[index]}}>
        <span className="absolute -top-9 -right-9 size-[150px] rounded-full bg-[rgba(21,21,26,.1)]"></span>
        <span className="absolute right-[30px] -bottom-[46px] size-[92px] rounded-full bg-[rgba(21,21,26,.08)]"></span>
        <span className={`absolute right-4 bottom-4 left-5 font-serif leading-none ${index === 0 ? 'text-[44px] md:text-[64px]' : 'text-[24px] md:text-[26px]'}`}>
          {domain.title}
        </span>
      </div>
    ))}
  </div>
}
