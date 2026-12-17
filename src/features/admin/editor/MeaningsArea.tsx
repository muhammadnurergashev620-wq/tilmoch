// Ma'nolar qismi: chapda ma'nolar ro'yxati, o'ngda tanlangan ma'noning barcha bloklari.
import {useState} from "react";
import type {WordFull} from "../wordTypes.ts";
import MeaningNav from "./MeaningNav.tsx";
import MeaningPanel from "./MeaningPanel.tsx";
import EmptyBox from "../ui/EmptyBox.tsx";

export default function MeaningsArea({word, languageId, onChanged}: { word: WordFull, languageId: number, onChanged: () => void }) {
  const [selectedId, setSelectedId] = useState(0);
  const meaning = word.meanings.find((item) => item.id === selectedId) || word.meanings[0];

  return <div className="flex flex-wrap items-start gap-6">
    <MeaningNav word={word} selectedId={meaning ? meaning.id : 0} onSelect={setSelectedId} onChanged={onChanged}/>
    <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-5">
      {meaning
        ? <MeaningPanel key={meaning.id} meaning={meaning} languageId={languageId} onChanged={onChanged}/>
        : <EmptyBox title="Hali ma'no yo'q." text="Chapdagi shakl orqali birinchi ma'noni qo'shing."/>}
    </div>
  </div>
}
