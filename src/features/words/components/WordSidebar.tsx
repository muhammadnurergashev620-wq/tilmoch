// So'z sahifasining o'ng ustuni: "Mening ro'yxatim", sinonim/antonimlar va so'z birikmalari.
import type {WordFull} from "../types.ts";
import SaveToList from "../../lists/components/SaveToList.tsx";
import StatusPicker from "./StatusPicker.tsx";
import RelationsBlock from "./RelationsBlock.tsx";
import CollocationsBlock from "./CollocationsBlock.tsx";

export default function WordSidebar({word}: { word: WordFull }) {
  return <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-7 sm:min-w-[300px]">
    <div className="flex flex-col gap-[14px] rounded-[24px] border-[1.5px] border-[#15151A] p-6">
      <h3 className="m-0 font-serif text-[32px] leading-none font-normal">Mening ro'yxatim</h3>
      <SaveToList wordId={word.id} buttonText="Ro'yxatga qo'shish"/>
      <StatusPicker wordId={word.id}/>
    </div>
    <RelationsBlock word={word} type="synonym" title="Sinonimlar"/>
    <RelationsBlock word={word} type="antonym" title="Antonimlar"/>
    <CollocationsBlock word={word}/>
  </aside>
}
