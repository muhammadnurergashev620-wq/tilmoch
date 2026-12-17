// O'ng ustun: tanlangan ro'yxat nomi, amallari va undagi so'zlar.
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {WordList, WordListItem} from "../types.ts";
import RenameForm from "./RenameForm.tsx";
import DeleteButton from "./DeleteButton.tsx";
import ListItemRow from "./ListItemRow.tsx";
import EmptyState from "../../search/components/EmptyState.tsx";

interface Props {
  wordList: WordList;
  refreshCount: number;
  onChanged: () => void;
  onDeleted: () => void;
}

export default function SelectedList({wordList, refreshCount, onChanged, onDeleted}: Props) {
  const [items, setItems] = useState<WordListItem[]>([]);

  useEffect(() => {
    api.get<WordListItem[]>(`/word-lists/${wordList.id}/items`).then((response) => setItems(response.data));
  }, [wordList.id, refreshCount]);

  return <div className="flex min-w-0 flex-[1.4_1_520px] flex-col gap-[18px]">
    <div className="flex flex-wrap items-end justify-between gap-[10px]">
      <h2 className="m-0 font-serif text-[36px] leading-none font-normal md:text-[44px]">{wordList.title}</h2>
      <span className="text-[14px] font-semibold text-[#5C5C64]">Holatni almashtirish uchun bosing</span>
    </div>
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <RenameForm key={wordList.id} url={`/word-lists/${wordList.id}`} title={wordList.title} onDone={onChanged}/>
      <DeleteButton url={`/word-lists/${wordList.id}`} text="Ro'yxatni o'chirish" onDone={onDeleted}/>
    </div>
    <div className="border-t-[1.5px] border-[#15151A]">
      {items.map((item) => <ListItemRow key={item.wordId} item={item} onChanged={onChanged}/>)}
      {items.length === 0 && <EmptyState title="Ro'yxat bo'sh." text="Qidiruvdan so'z topib, shu ro'yxatga qo'shing."/>}
    </div>
    <Link to="/search" className="bp-btn flex h-[56px] items-center gap-[10px] self-start rounded-[14px] bg-[#15151A] px-[26px] text-[16px] font-extrabold text-[#F4F1EA]">So'z qo'shish &rarr;</Link>
  </div>
}
