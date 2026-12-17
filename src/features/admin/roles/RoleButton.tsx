// Rollar ro'yxatidagi bitta tugma: rol nomi va unga biriktirilgan ruxsatlar soni.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {Role} from "../types.ts";

interface Props {
  role: Role;
  isActive: boolean;
  refreshCount: number;
  onClick: () => void;
}

export default function RoleButton({role, isActive, refreshCount, onClick}: Props) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    api.get<unknown[]>(`/roles/${role.id}/permissions`).then((response) => setCount(response.data.length));
  }, [role.id, refreshCount]);

  return <button type="button" onClick={onClick} aria-pressed={isActive}
                 className={`bp-chip flex w-full cursor-pointer rounded-[18px] border-[1.5px] border-[#15151A] px-[18px] py-[14px] text-left ${isActive ? 'bg-[#15151A] text-[#F4F1EA]' : 'bg-transparent text-[#15151A]'}`}>
    <span className="flex flex-col gap-[2px]">
      <span className="text-[16px] font-extrabold">{role.title}</span>
      <span className="text-[12.5px] font-semibold opacity-80">{count} ta ruxsat</span>
    </span>
  </button>
}
