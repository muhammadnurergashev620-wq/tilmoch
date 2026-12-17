// Chap ustundagi bitta ro'yxat kartasi: nomi va "bilaman / jami" chizig'i.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {WordList, WordListItem} from "../types.ts";

interface Props {
  wordList: WordList;
  categoryTitle: string;
  masteredIds: number[];
  isActive: boolean;
  onSelect: () => void;
}

export default function ListCard({wordList, categoryTitle, masteredIds, isActive, onSelect}: Props) {
  const [items, setItems] = useState<WordListItem[]>([]);

  useEffect(() => {
    api.get<WordListItem[]>(`/word-lists/${wordList.id}/items`).then((response) => setItems(response.data));
  }, [wordList.id, masteredIds]);

  const doneCount = items.filter((item) => masteredIds.includes(item.wordId)).length;
  const percent = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;
  const subColor = isActive ? 'text-[#B4B4BC]' : 'text-[#4A4A52]';

  return <button type="button" onClick={onSelect}
                 className={`bp-card flex w-full cursor-pointer flex-col items-start gap-3 rounded-[22px] border-[1.5px] border-[#15151A] px-6 py-[22px] text-left ${isActive ? 'bg-[#15151A] text-[#F4F1EA]' : 'bg-[#EBE7DB] text-[#15151A]'}`}>
    <span className={`text-[12.5px] font-extrabold tracking-[.06em] uppercase ${subColor}`}>{categoryTitle}</span>
    <span className="font-serif text-[32px] leading-none md:text-[36px]">{wordList.title}</span>
    <span className={`text-[14.5px] font-semibold ${subColor}`}>{doneCount} / {items.length} so'z · bilaman</span>
    <span className="block h-[7px] w-full overflow-hidden rounded-full bg-[rgba(128,128,128,.3)]">
      <span className="block h-full rounded-full bg-[#D63B1F]" style={{width: `${percent}%`}}></span>
    </span>
  </button>
}
