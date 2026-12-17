// Lug'at bo'yicha filtr qatori: "Barchasi" va har bir lug'at uchun tugma.
import type {Dictionary} from "../../words/types.ts";
import FilterRow from "./FilterRow.tsx";
import Chip from "./Chip.tsx";

interface Props {
  label: string;
  dictionaries: Dictionary[];
  selectedId: number;
  getName: (dictionary: Dictionary) => string;
  onSelect: (dictionaryId: number) => void;
}

export default function DictionaryFilter({label, dictionaries, selectedId, getName, onSelect}: Props) {
  return <FilterRow label={label}>
    <Chip isActive={selectedId === 0} onClick={() => onSelect(0)}>Barchasi</Chip>
    {dictionaries.map((dictionary) => (
      <Chip key={dictionary.id} isActive={dictionary.id === selectedId} onClick={() => onSelect(dictionary.id)}>{getName(dictionary)}</Chip>
    ))}
  </FilterRow>
}
