// "Davom ettiring" bo'limidagi bitta ro'yxat kartasi: o'rganilgan / jami so'zlar.
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {WordList, WordListItem} from "../../lists/types.ts";

export default function ContinueCard({wordList, categoryTitle, masteredIds}: { wordList: WordList, categoryTitle: string, masteredIds: number[] }) {
  const [items, setItems] = useState<WordListItem[]>([]);

  useEffect(() => {
    api.get<WordListItem[]>(`/word-lists/${wordList.id}/items`).then((response) => setItems(response.data));
  }, [wordList.id]);

  const doneCount = items.filter((item) => masteredIds.includes(item.wordId)).length;
  const percent = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;

  return <Link to={`/lists?listId=${wordList.id}`} className="bp-card flex flex-col gap-[14px] rounded-[22px] bg-[#EBE7DB] p-6 text-[#15151A]">
    <span className="text-[12.5px] font-extrabold tracking-[.06em] text-[#5C5C64] uppercase">{categoryTitle}</span>
    <span className="font-serif text-[32px] leading-none md:text-[36px]">{wordList.title}</span>
    <span className="text-[14.5px] font-semibold text-[#4A4A52]">{doneCount} / {items.length} so'z o'rganildi</span>
    <span className="block h-[7px] overflow-hidden rounded-full bg-[rgba(21,21,26,.14)]">
      <span className="block h-full rounded-full bg-[#D63B1F]" style={{width: `${percent}%`}}></span>
    </span>
  </Link>
}
