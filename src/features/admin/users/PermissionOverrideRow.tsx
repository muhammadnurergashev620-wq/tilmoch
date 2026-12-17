// Alohida ruxsatlar ro'yxatidagi bitta qator: "resurs · amal" va uchta variant.
import {useState} from "react";
import type {Permission} from "../types.ts";
import Chip from "../ui/Chip.tsx";

interface Props {
  permission: Permission;
  value: boolean | null;
  isLocked: boolean;
  onChoose: (value: boolean | null) => Promise<void>;
}

const OPTIONS = [{label: 'Rolga qarab', value: null}, {label: 'Ruxsat', value: true}, {label: 'Taqiq', value: false}];

export default function PermissionOverrideRow({permission, value, isLocked, onChoose}: Props) {
  const [isBusy, setIsBusy] = useState(false);

  async function choose(newValue: boolean | null) {
    setIsBusy(true);
    await onChoose(newValue);
    setIsBusy(false);
  }

  return <div className="bp-row flex flex-wrap items-center gap-x-[14px] gap-y-2 border-b border-[rgba(21,21,26,.18)] p-3">
    <span className="flex-[1_1_160px] text-[15px] font-bold">{permission.resource} · {permission.action}</span>
    <span className="flex flex-wrap gap-[6px]">
      {OPTIONS.map((option) => <Chip key={option.label} small isActive={option.value === value} disabled={isLocked || isBusy} onClick={() => choose(option.value)}>{option.label}</Chip>)}
    </span>
  </div>
}
