// Yangi foydalanuvchi roli: ADMIN, TEACHER yoki STUDENT (SUPERADMIN yo'q).
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";

const CREATABLE_ROLES = ['ADMIN', 'TEACHER', 'STUDENT'];

export default function RoleChips({role, onSelect}: { role: string, onSelect: (role: string) => void }) {
  return <ChipRow label="Roli">
    {CREATABLE_ROLES.map((item) => <Chip key={item} isActive={item === role} onClick={() => onSelect(item)}>{item}</Chip>)}
  </ChipRow>
}
