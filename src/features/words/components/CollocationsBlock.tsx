// "So'z birikmalari" bloki: barcha ma'nolardagi birikmalar ro'yxati.
import type {WordFull} from "../types.ts";

export default function CollocationsBlock({word}: { word: WordFull }) {
  const collocations = word.meanings.flatMap((meaning) => meaning.collocations);
  if (collocations.length === 0) return null;

  return <div className="flex flex-col gap-[14px]">
    <h3 className="m-0 font-serif text-[32px] leading-none font-normal">So'z birikmalari</h3>
    <div className="border-t-[1.5px] border-[#15151A]">
      {collocations.map((collocation) => (
        <div key={collocation.id} className="border-b border-[rgba(21,21,26,.18)] px-1 py-[14px] text-[17px] font-bold">{collocation.value}</div>
      ))}
    </div>
  </div>
}
