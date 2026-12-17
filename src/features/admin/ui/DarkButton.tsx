// Asosiy qora tugma (Saqlash, Yaratish, Qo'shish).
import type {ReactNode} from "react";

interface Props {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
}

export default function DarkButton({children, onClick, disabled, type = 'submit'}: Props) {
  return <button type={type} onClick={onClick} disabled={disabled}
                 className="bp-btn h-12 cursor-pointer rounded-[12px] border-0 bg-[#15151A] px-6 text-[15px] font-extrabold text-[#F4F1EA] disabled:cursor-default disabled:opacity-60">
    {children}
  </button>
}
