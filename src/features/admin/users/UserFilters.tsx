// Foydalanuvchilar sahifasining tepasi: rol bo'yicha filtr va "+ Foydalanuvchi qo'shish" tugmasi.
import {ALL_ROLES} from "../roles.ts";
import Chip from "../ui/Chip.tsx";
import DarkButton from "../ui/DarkButton.tsx";

interface Props {
  role: string;
  onSelect: (role: string) => void;
  isFormOpen: boolean;
  onToggleForm: () => void;
}

export default function UserFilters({role, onSelect, isFormOpen, onToggleForm}: Props) {
  return <div className="flex flex-wrap items-end justify-between gap-3">
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[13px] font-bold text-[#4A4A52]">ROL</span>
      <Chip isActive={role === ''} onClick={() => onSelect('')}>Hammasi</Chip>
      {ALL_ROLES.map((item) => <Chip key={item} isActive={item === role} onClick={() => onSelect(item)}>{item}</Chip>)}
    </div>
    <DarkButton type="button" onClick={onToggleForm}>{isFormOpen ? 'Yopish' : "+ Foydalanuvchi qo'shish"}</DarkButton>
  </div>
}
