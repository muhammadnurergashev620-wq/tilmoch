// Dumaloq tanlash tugmasi (filtrlar, so'z turi, holat). Tanlangani qora bo'ladi.
import type {ReactNode} from "react";

export default function Chip({isActive, onClick, children}: { isActive: boolean, onClick: () => void, children: ReactNode }) {
  return <button type="button" onClick={onClick}
                 className={`bp-chip h-[44px] cursor-pointer rounded-full border-[1.5px] border-[#15151A] px-5 text-[14.5px] font-bold ${isActive ? 'bg-[#15151A] text-[#F4F1EA]' : 'bg-transparent text-[#15151A]'}`}>
    {children}
  </button>
}
