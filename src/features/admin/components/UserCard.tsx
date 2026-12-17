// Yon menyu pastidagi karta: kirgan foydalanuvchi ismi va roli.
import {useContext} from "react";
import {AuthContext} from "../../common/contexts/AuthContext.ts";

export default function UserCard() {
  const {user} = useContext(AuthContext);
  if (!user) return null;

  return <div className="flex items-center gap-3 rounded-[14px] bg-[rgba(244,241,234,.08)] p-3">
    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#D63B1F] font-serif text-[21px]" aria-hidden="true">
      {user.firstName.charAt(0).toUpperCase()}
    </span>
    <span className="flex min-w-0 flex-col leading-[1.25]">
      <span className="truncate text-[14.5px] font-extrabold">{user.firstName} {user.lastName}</span>
      <span className="text-[12.5px] font-semibold whitespace-nowrap text-[#B4B4BC]">Rol: {user.role}</span>
    </span>
  </div>
}
