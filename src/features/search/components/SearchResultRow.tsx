// Qidiruv natijasining bitta qatori. Talaffuz, so'z turi, tarjima va ma'noni /words/:id/full dan oladi.
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {Word, WordFull} from "../../words/types.ts";
import SpeakButton from "../../words/components/SpeakButton.tsx";

export default function SearchResultRow({word, dictionaryTitle}: { word: Word, dictionaryTitle: string }) {
  const [fullWord, setFullWord] = useState<WordFull | null>(null);

  useEffect(() => {
    api.get<WordFull>(`/words/${word.id}/full`).then((response) => setFullWord(response.data));
  }, [word.id]);

  const firstMeaning = fullWord?.meanings[0];
  const translations = firstMeaning ? firstMeaning.translations.map((translation) => translation.value).join(' · ') : '';

  return <div className="bp-row flex items-center gap-4 border-b border-[rgba(21,21,26,.18)] px-2 py-[22px] md:px-3">
    <SpeakButton text={word.value} audio={fullWord?.pronunciations[0]?.audio}/>
    <Link to={`/words/${word.id}`} className="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-3 text-[#15151A]">
      <span className="flex min-w-0 flex-[1_1_220px] flex-col gap-1">
        <span className="bp-t font-serif text-[34px] leading-none break-words md:text-[42px]">{word.value}</span>
        <span className="text-[14px] font-semibold text-[#5C5C64]">{fullWord?.pronunciations[0]?.value}</span>
      </span>
      <span className="flex-[0_0_80px] text-[14px] font-extrabold">{fullWord?.partOfSpeech.shortTitle || fullWord?.partOfSpeech.title}</span>
      <span className="flex min-w-0 flex-[1_1_240px] flex-col gap-[3px]">
        <span className="text-[17px] font-extrabold">{translations || '—'}</span>
        <span className="line-clamp-2 text-[14px] leading-[1.4] text-[#4A4A52]">{firstMeaning?.value}</span>
      </span>
      <span className="flex-[0_0_130px] text-[13.5px] font-bold text-[#5C5C64]">{dictionaryTitle}</span>
      <span className="flex flex-none items-center gap-2 text-[15px] font-extrabold">Ochish &rarr;</span>
    </Link>
  </div>
}
