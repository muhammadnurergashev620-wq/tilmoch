// Tanlangan ro'yxatdagi bitta so'z: tinglash, so'z, tarjima, holat tugmasi va olib tashlash.
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {WordFull} from "../../words/types.ts";
import type {WordListItem} from "../types.ts";
import SpeakButton from "../../words/components/SpeakButton.tsx";
import StatusButton from "./StatusButton.tsx";
import RemoveItemButton from "./RemoveItemButton.tsx";

export default function ListItemRow({item, onChanged}: { item: WordListItem, onChanged: () => void }) {
  const [fullWord, setFullWord] = useState<WordFull | null>(null);

  useEffect(() => {
    api.get<WordFull>(`/words/${item.wordId}/full`).then((response) => setFullWord(response.data));
  }, [item.wordId]);

  const translation = fullWord?.meanings[0]?.translations.map((translationItem) => translationItem.value).join(' · ');

  return <div className="bp-row flex flex-wrap items-center gap-x-5 gap-y-[10px] border-b border-[rgba(21,21,26,.18)] px-2 py-4 md:px-3">
    <SpeakButton text={item.word.value} audio={fullWord?.pronunciations[0]?.audio} size={44}/>
    <Link to={`/words/${item.wordId}`} className="bp-l min-w-0 flex-[1_1_140px] font-serif text-[30px] leading-none text-[#15151A] md:text-[34px]">{item.word.value}</Link>
    <span className="min-w-0 flex-[1_1_140px] text-[16px] font-bold">{translation || '—'}</span>
    <StatusButton wordId={item.wordId} onChanged={onChanged}/>
    <RemoveItemButton listId={item.wordListId} wordId={item.wordId} onRemoved={onChanged}/>
  </div>
}
