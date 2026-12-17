// So'zlar jadvalidagi bitta qator: ID, so'z, so'z turi, lug'at, "Tahrirlash" va "O'chirish".
import {useState} from "react";
import {Link} from "react-router";
import type {Word} from "../types.ts";
import {deleteRequest} from "../deleteRequest.ts";
import DeleteButton from "../ui/DeleteButton.tsx";
import Message from "../ui/Message.tsx";

interface Props {
  word: Word;
  dictionaryTitle: string;
  partOfSpeechTitle: string;
  onChanged: () => void;
}

export default function WordRow({word, dictionaryTitle, partOfSpeechTitle, onChanged}: Props) {
  const [errorText, setErrorText] = useState('');

  return <div className="bp-row flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[rgba(21,21,26,.18)] px-3 py-[14px]">
    <span className="flex-[0_0_64px] text-[14px] font-bold text-[#4A4A52]">#{word.id}</span>
    <span className="flex-[1_1_180px] font-serif text-[32px] leading-none">{word.value}</span>
    <span className="flex-[0_0_120px] text-[14px] font-bold">{partOfSpeechTitle}</span>
    <span className="flex-[1_1_160px] text-[14px] font-semibold text-[#4A4A52]">{dictionaryTitle}</span>
    <span className="flex flex-[0_0_250px] flex-wrap items-center gap-2">
      <Link to={`/admin/words/${word.id}`} className="flex h-9 items-center rounded-full bg-[#15151A] px-[14px] text-[13px] font-bold text-[#F4F1EA]">Tahrirlash</Link>
      <DeleteButton question="Ma'nolari ham o'chadi. Davom etamizmi?" onConfirm={() => deleteRequest(`/words/${word.id}`, setErrorText, onChanged)}/>
    </span>
    <Message errorText={errorText}/>
  </div>
}
