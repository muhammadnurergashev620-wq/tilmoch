// So'z turlaridan bittasini tanlash chiplari.
import type {PartOfSpeech} from "../types.ts";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";

interface Props {
  label: string;
  partsOfSpeech: PartOfSpeech[];
  selectedId: number;
  onSelect: (id: number) => void;
}

export default function PartOfSpeechChips({label, partsOfSpeech, selectedId, onSelect}: Props) {
  return <ChipRow label={label}>
    {partsOfSpeech.map((item) => <Chip key={item.id} isActive={item.id === selectedId} onClick={() => onSelect(item.id)}>{item.title}</Chip>)}
  </ChipRow>
}
