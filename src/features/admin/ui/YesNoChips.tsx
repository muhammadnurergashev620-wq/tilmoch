// Ikki variantli tanlov (masalan: Faol / Nofaol, Ha / Yo'q).
import Chip from "./Chip.tsx";
import ChipRow from "./ChipRow.tsx";

interface Props {
  label: string;
  yesText: string;
  noText: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

export default function YesNoChips({label, yesText, noText, value, onChange}: Props) {
  return <ChipRow label={label}>
    <Chip isActive={value} onClick={() => onChange(true)}>{yesText}</Chip>
    <Chip isActive={!value} onClick={() => onChange(false)}>{noText}</Chip>
  </ChipRow>
}
