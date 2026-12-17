// "Talaffuz" bloki: talaffuzlar ro'yxati va yangi talaffuz qo'shish (audio faqat manzil).
import {useState} from "react";
import type {WordFull} from "../wordTypes.ts";
import {deleteRequest} from "../deleteRequest.ts";
import Card from "../ui/Card.tsx";
import Hint from "../ui/Hint.tsx";
import Message from "../ui/Message.tsx";
import DeleteButton from "../ui/DeleteButton.tsx";
import PronunciationForm from "./PronunciationForm.tsx";

export default function PronunciationBlock({word, languageId, onChanged}: { word: WordFull, languageId: number, onChanged: () => void }) {
  const [errorText, setErrorText] = useState('');

  return <Card title="Talaffuz">
    <div className="border-t-[1.5px] border-[#15151A]">
      {word.pronunciations.length === 0 && <p className="m-0 py-3 text-[14px] font-semibold text-[#4A4A52]">Hali talaffuz yo'q.</p>}
      {word.pronunciations.map((item) => (
        <div key={item.id} className="bp-row flex flex-wrap items-center gap-x-[18px] gap-y-2 border-b border-[rgba(21,21,26,.18)] p-3">
          <span className="flex-[0_0_130px] text-[13px] font-extrabold tracking-[.05em] uppercase">{item.category.title}</span>
          <span className="flex-[1_1_140px] text-[22px] font-bold">{item.value}</span>
          <span className="flex-[1_1_180px] text-[14px] font-semibold text-[#4A4A52]">{item.audio || "audio yo'q"}</span>
          <DeleteButton onConfirm={() => deleteRequest(`/pronunciations/${item.id}`, setErrorText, onChanged)}/>
        </div>
      ))}
    </div>
    <Message errorText={errorText}/>
    <PronunciationForm wordId={word.id} languageId={languageId} onCreated={onChanged}/>
    <Hint>Audio fayl manzili (audio) ixtiyoriy. Fayl yuklash backendda yo'q: faqat manzil yoziladi.</Hint>
  </Card>
}
