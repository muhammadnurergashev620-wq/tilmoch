// Tarjima ostidagi misol bloki: birinchi misol va uning qo'llanishi (misol tarjimasi backendda yo'q).
import type {WordFull} from "../../words/types.ts";

export default function ExampleBlock({word, languageName}: { word: WordFull | null, languageName: string }) {
  const example = word ? word.meanings.flatMap((meaning) => meaning.examples)[0] : undefined;
  if (!example) return null;

  return <div className="flex flex-wrap items-stretch gap-5">
    <div className="flex flex-[1_1_300px] flex-col gap-[6px] rounded-[20px] bg-[#EBE7DB] px-6 py-[22px]">
      <span className="text-[12.5px] font-extrabold tracking-[.06em] text-[#5C5C64] uppercase">Misol · {languageName}</span>
      <span className="text-[19px] leading-[1.45] font-bold">{example.value}</span>
    </div>
    <div className="flex flex-[1_1_300px] flex-col gap-[6px] rounded-[20px] border-[1.5px] border-[#15151A] px-6 py-[22px]">
      <span className="text-[12.5px] font-extrabold tracking-[.06em] text-[#5C5C64] uppercase">Qo'llanishi</span>
      <span className="text-[19px] leading-[1.45] font-bold">{example.usage}</span>
    </div>
  </div>
}
