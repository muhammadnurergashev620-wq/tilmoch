// Tillar ro'yxatidan bittasini tanlash uchun chiplar.
import type {Language} from "../types.ts";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";

interface Props {
  label: string;
  languages: Language[];
  selectedId: number;
  onSelect: (id: number) => void;
}

export default function LanguageChips({label, languages, selectedId, onSelect}: Props) {
  return <ChipRow label={label}>
    {languages.map((language) => (
      <Chip key={language.id} isActive={language.id === selectedId} onClick={() => onSelect(language.id)}>{language.title}</Chip>
    ))}
  </ChipRow>
}
