// Foydalanuvchilar rol bo'yicha: har rol uchun GET /users?role=...&limit=1 dan total olinadi.
import {useEffect, useState} from "react";
import {ALL_ROLES} from "../roles.ts";
import SectionTitle from "../ui/SectionTitle.tsx";
import BarRow from "./BarRow.tsx";
import {getTotal} from "./getTotal.ts";

export default function RoleBars() {
  const [counts, setCounts] = useState<number[]>([]);

  useEffect(() => {
    Promise.all(ALL_ROLES.map((role) => getTotal('/users', {role}))).then(setCounts);
  }, []);

  const max = Math.max(1, ...counts);

  return <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-[14px]">
    <SectionTitle text="Foydalanuvchilar"/>
    <div className="border-t-[1.5px] border-[#15151A]">
      {counts.length > 0 && ALL_ROLES.map((role, index) => (
        <BarRow key={role} title={role} info={`${counts[index]} ta`} color="#15151A" percent={Math.round(counts[index] / max * 100)}/>
      ))}
    </div>
  </div>
}
