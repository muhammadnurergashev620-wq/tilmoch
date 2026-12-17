// "Sinab ko'ring" tugmalari: tanlangan lug'atning birinchi 4 ta so'zi.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {Word, WordsResponse} from "../../words/types.ts";

export default function QuickWords({dictionaryId, onPick}: { dictionaryId: number, onPick: (text: string) => void }) {
  const [words, setWords] = useState<Word[]>([]);

  useEffect(() => {
    api.get<WordsResponse>('/words', {params: {dictionaryId, limit: 4}}).then((response) => setWords(response.data.data));
  }, [dictionaryId]);

  if (words.length === 0) return null;

  return <span className="flex flex-wrap items-center gap-2 text-[14px] font-semibold text-[#5C5C64] lg:ml-auto">
    Sinab ko'ring:
    {words.map((word) => (
      <button key={word.id} type="button" onClick={() => onPick(word.value)}
              className="bp-chip h-[36px] cursor-pointer rounded-full border-[1.5px] border-[rgba(21,21,26,.4)] bg-transparent px-[14px] text-[13.5px] font-bold text-[#15151A]">
        {word.value}
      </button>
    ))}
  </span>
}
