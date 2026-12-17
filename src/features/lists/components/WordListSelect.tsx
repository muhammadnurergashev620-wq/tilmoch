// Foydalanuvchi ro'yxatlarini tanlash (select). Ro'yxat bo'lmasa "Avval ro'yxat yarating" havolasini ko'rsatadi.
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {WordList, WordListsResponse} from "../types.ts";

export default function WordListSelect({value, onChange}: { value: number, onChange: (listId: number) => void }) {
  const [wordLists, setWordLists] = useState<WordList[]>([]);

  useEffect(() => {
    api.get<WordListsResponse>('/word-lists', {params: {limit: 100}}).then((response) => {
      setWordLists(response.data.data);
      if (response.data.data.length > 0) onChange(response.data.data[0].id);
    });
  }, [onChange]);

  if (wordLists.length === 0) {
    return <Link to="/lists" className="bp-l text-[14px] font-extrabold text-[#15151A] underline underline-offset-[3px]">Avval ro'yxat yarating</Link>
  }

  return <select value={value} onChange={(event) => onChange(Number(event.target.value))} aria-label="Ro'yxat"
                 className="bp-in h-[42px] cursor-pointer rounded-[12px] border-[1.5px] border-[#15151A] bg-[#FFFDF8] px-3 text-[14px] font-bold text-[#15151A]">
    {wordLists.map((wordList) => <option key={wordList.id} value={wordList.id}>{wordList.title}</option>)}
  </select>
}
