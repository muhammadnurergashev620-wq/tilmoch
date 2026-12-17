// Bir qator chiplar va ularning nomi (masalan: "LUG'AT", "So'z turi").
import type {ReactNode} from "react";

export default function ChipRow({label, children}: { label: string, children: ReactNode }) {
  return <div className="flex flex-col gap-[7px]">
    <span className="text-[13px] font-bold">{label}</span>
    <div className="flex flex-wrap items-center gap-2">{children}</div>
  </div>
}
