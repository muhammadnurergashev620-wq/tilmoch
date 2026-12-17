// "Kim nimani qila oladi" jadvali: rolni tanlasa, o'sha ustun ajralib ko'rinadi. Matnlar statik.
import {useState} from "react";
import {ACCESS_LEVELS, ACCESS_NOTES, ACCESS_ROLES, ACCESS_ROWS} from "./accessRows.ts";
import SectionTitle from "../ui/SectionTitle.tsx";
import Chip from "../ui/Chip.tsx";
import Hint from "../ui/Hint.tsx";

export default function AccessTable() {
  const [roleIndex, setRoleIndex] = useState(0);

  return <div className="flex flex-col gap-[14px]">
    <SectionTitle text="Kim nimani qila oladi"/>
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[13px] font-bold text-[#4A4A52]">KO'RISH ROLI</span>
      {ACCESS_ROLES.map((role, index) => <Chip key={role} isActive={index === roleIndex} onClick={() => setRoleIndex(index)}>{role}</Chip>)}
    </div>
    <Hint>{ACCESS_NOTES[roleIndex]}</Hint>
    <div className="overflow-x-auto rounded-[20px] border-[1.5px] border-[#15151A] bg-[#FFFDF8]">
      <div className="flex min-w-[720px] border-b-[1.5px] border-[#15151A] bg-[#EBE7DB] text-[13px] font-extrabold tracking-[.06em]">
        <span className="flex-[2.4] px-5 py-[14px]">RESURS</span>
        {ACCESS_ROLES.map((role) => <span key={role} className="flex-1 px-3 py-[14px] text-center">{role}</span>)}
      </div>
      {ACCESS_ROWS.map((row) => <AccessRow key={row.label} label={row.label} sub={row.sub} levels={row.levels} roleIndex={roleIndex}/>)}
    </div>
    <Hint>SUPERADMIN hamma narsani qila oladi. U birinchi ishga tushishda .env dagi SUPERADMIN_USERNAME va SUPERADMIN_PASSWORD dan avtomatik yaratiladi.</Hint>
  </div>
}

function AccessRow({label, sub, levels, roleIndex}: { label: string, sub: string, levels: string[], roleIndex: number }) {
  return <div className="flex min-w-[720px] items-stretch border-b border-[rgba(21,21,26,.14)]">
    <span className="flex flex-[2.4] flex-col gap-1 px-5 py-4"><span className="text-[16px] font-extrabold">{label}</span><span className="text-[13.5px] leading-normal text-[#4A4A52]">{sub}</span></span>
    {levels.map((level, index) => (
      <span key={index} className={`flex flex-1 items-center justify-center px-2 py-3 ${index === roleIndex ? 'bg-[#EBE7DB]' : ''}`}>
        <span className={`rounded-full border-[1.5px] border-[#15151A] px-[14px] py-[7px] text-[13px] font-extrabold ${ACCESS_LEVELS[level].className}`}>{ACCESS_LEVELS[level].text}</span>
      </span>
    ))}
  </div>
}
