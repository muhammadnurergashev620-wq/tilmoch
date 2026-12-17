// Ikkinchi darajali tugma: oq fon, qora chegara.
import type {ReactNode} from "react";

interface Props {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
}

export default function OutlineButton({children, onClick, disabled, type = 'submit'}: Props) {
  return <button type={type} onClick={onClick} disabled={disabled}
                 className="bp-out h-11 cursor-pointer rounded-[12px] border-[1.5px] border-[#15151A] bg-transparent px-5 text-[14.5px] font-extrabold text-[#15151A] disabled:cursor-default disabled:opacity-60">
    {children}
  </button>
}
