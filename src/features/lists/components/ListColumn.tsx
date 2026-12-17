// Chap ustun: ro'yxat kartalari va yangi ro'yxat formasi. "Bilaman" so'zlarni shu yerda oladi.
import {useEffect, useState} from "react";
import type {Category, WordList} from "../types.ts";
import {getMasteredWordIds} from "../getMasteredWordIds.ts";
import ListCard from "./ListCard.tsx";
import CreateListForm from "./CreateListForm.tsx";

interface Props {
  wordLists: WordList[];
  categories: Category[];
  selectedListId: number;
  refreshCount: number;
  onSelect: (listId: number) => void;
}

export default function ListColumn({wordLists, categories, selectedListId, refreshCount, onSelect}: Props) {
  const [masteredIds, setMasteredIds] = useState<number[]>([]);

  useEffect(() => {
    getMasteredWordIds().then((wordIds) => setMasteredIds(wordIds));
  }, [refreshCount]);

  function categoryTitle(categoryId: number) {
    const category = categories.find((item) => item.id === categoryId);
    return category ? category.title : '';
  }

  return <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
    {wordLists.map((wordList) => (
      <ListCard key={wordList.id} wordList={wordList} categoryTitle={categoryTitle(wordList.categoryId)} masteredIds={masteredIds}
                isActive={wordList.id === selectedListId} onSelect={() => onSelect(wordList.id)}/>
    ))}
    {wordLists.length === 0 && <span className="py-6 text-[16px] text-[#4A4A52]">Bu turkumda ro'yxat yo'q.</span>}
    <CreateListForm categories={categories} onCreated={onSelect}/>
  </div>
}
