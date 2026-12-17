// Filtrlarning bitta qatori: chapda nomi (TIL, SO'Z TURI, LUG'AT), o'ngda tugmalar.
import type {ReactNode} from "react";

export default function FilterRow({label, children}: { label: string, children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-[10px]">
    <span className="w-full text-[13px] font-extrabold text-[#5C5C64] sm:w-[84px]">{label}</span>
    {children}
  </div>
}
