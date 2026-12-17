// Ro'yxatlar sahifasining tepasi: sarlavha, turkum tugmalari, yangi turkum formasi va tanlangan turkum amallari.
import {useState} from "react";
import type {Category} from "../types.ts";
import Chip from "../../search/components/Chip.tsx";
import CategoryForm from "./CategoryForm.tsx";
import RenameForm from "./RenameForm.tsx";
import DeleteButton from "./DeleteButton.tsx";

interface Props {
  categories: Category[];
  categoryId: number;
  onSelect: (categoryId: number) => void;
  onChanged: () => void;
}

export default function ListsHeader({categories, categoryId, onSelect, onChanged}: Props) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const selected = categories.find((category) => category.id === categoryId);

  function handleCreated(newCategoryId: number) {
    setIsFormOpen(false);
    onSelect(newCategoryId);
    onChanged();
  }

  return <>
    <div className="flex flex-wrap items-end justify-between gap-4">
      <h1 className="bp-up m-0 font-serif text-[52px] leading-[.96] font-normal tracking-[-0.025em] md:text-[88px]">So'zlar <em className="text-[#D63B1F]">ro'yxati</em></h1>
      <div className="flex flex-wrap gap-[10px]">
        <Chip isActive={categoryId === 0} onClick={() => onSelect(0)}>Barchasi</Chip>
        {categories.map((category) => (
          <Chip key={category.id} isActive={category.id === categoryId} onClick={() => onSelect(category.id)}>{category.title}</Chip>
        ))}
        <Chip isActive={isFormOpen} onClick={() => setIsFormOpen(!isFormOpen)}>+ Turkum</Chip>
      </div>
    </div>
    {isFormOpen && <CategoryForm onCreated={handleCreated}/>}
    {selected && <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-semibold text-[#5C5C64]">
      <span>Turkum: <b className="text-[#15151A]">{selected.title}</b></span>
      <RenameForm key={selected.id} url={`/word-list-categories/${selected.id}`} title={selected.title} onDone={onChanged}/>
      <DeleteButton url={`/word-list-categories/${selected.id}`} text="Turkumni o'chirish" onDone={() => onSelect(0)}/>
    </div>}
  </>
}
