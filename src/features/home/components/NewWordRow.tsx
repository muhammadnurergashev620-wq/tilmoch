// "Yangi qo'shilgan so'zlar" ro'yxatining bitta qatori. So'z turi va tarjimani /words/:id/full dan oladi.
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {Word, WordFull} from "../../words/types.ts";

export default function NewWordRow({word, number, dictionaryTitle}: { word: Word, number: number, dictionaryTitle: string }) {
  const [fullWord, setFullWord] = useState<WordFull | null>(null);

  useEffect(() => {
    api.get<WordFull>(`/words/${word.id}/full`).then((response) => setFullWord(response.data));
  }, [word.id]);

  const translation = fullWord?.meanings[0]?.translations.map((item) => item.value).join(' · ');

  return <Link to={`/words/${word.id}`} className="bp-row flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[rgba(21,21,26,.18)] px-2 py-5 text-[#15151A] md:px-3">
    <span className="w-[44px] flex-none font-serif text-[28px] text-[#8A8A92] italic">{number < 10 ? `0${number}` : number}</span>
    <span className="bp-t min-w-0 flex-[1_1_200px] font-serif text-[32px] leading-none md:text-[38px]">{word.value}</span>
    <span className="flex-[0_0_70px] text-[14px] font-bold text-[#5C5C64]">{fullWord?.partOfSpeech.shortTitle || fullWord?.partOfSpeech.title}</span>
    <span className="flex-[1_1_200px] text-[16px] font-bold">{translation || '—'}</span>
    <span className="flex-[0_0_150px] text-[14px] text-[#5C5C64]">{dictionaryTitle}</span>
    <span className="flex flex-none items-center gap-2 text-[15px] font-extrabold">Ochish &rarr;</span>
  </Link>
}
