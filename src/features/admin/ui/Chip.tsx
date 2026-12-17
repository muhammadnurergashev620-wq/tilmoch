// Dumaloq tanlash tugmasi. Tanlangani qora. small bo'lsa kichikroq.
import type {ReactNode} from "react";

interface Props {
  isActive: boolean;
  onClick: () => void;
  children: ReactNode;
  small?: boolean;
  disabled?: boolean;
}

export default function Chip({isActive, onClick, children, small, disabled}: Props) {
  const size = small ? 'h-9 px-[14px] text-[13px]' : 'h-[42px] px-[18px] text-[14px]';
  const color = isActive ? 'bg-[#15151A] text-[#F4F1EA]' : 'bg-transparent text-[#15151A]';
  return <button type="button" onClick={onClick} aria-pressed={isActive} disabled={disabled}
                 className={`bp-chip cursor-pointer rounded-full border-[1.5px] border-[#15151A] font-bold disabled:cursor-default disabled:opacity-50 ${size} ${color}`}>
    {children}
  </button>
}
