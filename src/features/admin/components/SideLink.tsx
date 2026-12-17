// Yon menyudagi bitta havola: tanlangani och rangda ko'rinadi.
import {NavLink} from "react-router";

interface Props {
  to: string;
  label: string;
  end?: boolean;
}

export default function SideLink({to, label, end}: Props) {
  return <NavLink to={to} end={end}
                  className={({isActive}) => `block rounded-[12px] px-4 py-[11px] text-[14.5px] font-bold ${isActive ? 'bg-[#F4F1EA] text-[#15151A]' : 'bp-side text-[#F4F1EA]'}`}>
    {label}
  </NavLink>
}
