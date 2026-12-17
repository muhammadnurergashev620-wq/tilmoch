// So'zlar sahifasining tepasi: lug'at chiplari, qidiruv maydoni va "+ Yangi so'z" tugmasi.
import type {Dictionary} from "../types.ts";
import Chip from "../ui/Chip.tsx";
import Field from "../ui/Field.tsx";
import DarkButton from "../ui/DarkButton.tsx";

interface Props {
  dictionaries: Dictionary[];
  dictionaryId: number;
  onSelect: (id: number) => void;
  searchText: string;
  onSearch: (text: string) => void;
  isFormOpen: boolean;
  onToggleForm: () => void;
}

export default function WordFilters({dictionaries, dictionaryId, onSelect, searchText, onSearch, isFormOpen, onToggleForm}: Props) {
  return <div className="flex flex-col gap-4">
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[13px] font-bold text-[#4A4A52]">LUG'AT</span>
      <Chip isActive={dictionaryId === 0} onClick={() => onSelect(0)}>Barchasi</Chip>
      {dictionaries.map((dictionary) => <Chip key={dictionary.id} isActive={dictionary.id === dictionaryId} onClick={() => onSelect(dictionary.id)}>{dictionary.title}</Chip>)}
    </div>
    <div className="flex flex-wrap items-end gap-3">
      <Field id="word-search" type="search" label="So'z bo'yicha qidirish" value={searchText} onChange={onSearch} placeholder="Masalan: bank"/>
      <DarkButton type="button" onClick={onToggleForm}>{isFormOpen ? 'Yopish' : "+ Yangi so'z"}</DarkButton>
    </div>
  </div>
}
