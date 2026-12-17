// Foydalanuvchilar ro'yxati: har qator bosilganda o'ng tomonda ma'lumotlari ochiladi.
import type {AdminUser, ListResponse} from "../types.ts";
import {ROLE_COLORS} from "../roles.ts";
import Loading from "../ui/Loading.tsx";

interface Props {
  result: ListResponse<AdminUser> | null;
  selectedId: number;
  onSelect: (id: number) => void;
}

export default function UserList({result, selectedId, onSelect}: Props) {
  if (!result) return <Loading/>;

  return <section className="flex min-w-0 flex-[1_1_520px] flex-col gap-3">
    <span className="text-[15px] font-extrabold">Jami: {result.total} ta foydalanuvchi</span>
    <div className="border-t-[1.5px] border-[#15151A]">
      {result.data.map((user) => (
        <button key={user.id} type="button" onClick={() => onSelect(user.id)} aria-pressed={user.id === selectedId}
                className={`bp-row box-border flex w-full cursor-pointer items-center gap-[14px] border-0 border-b border-solid border-[rgba(21,21,26,.18)] px-3 py-[14px] text-left text-[#15151A] ${user.id === selectedId ? 'bg-[#EBE7DB]' : 'bg-transparent'}`}>
          <span className="flex size-[42px] flex-none items-center justify-center rounded-full font-serif text-[22px]" style={{background: ROLE_COLORS[user.role]}} aria-hidden="true">{user.firstName.charAt(0)}</span>
          <span className="flex flex-[1_1_140px] flex-col gap-[2px]">
            <span className="text-[16px] font-extrabold">{user.firstName} {user.lastName}</span>
            <span className="text-[13.5px] font-semibold text-[#4A4A52]">@{user.username}</span>
          </span>
          <span className="rounded-full border-[1.5px] border-[#15151A] px-3 py-[5px] text-[12.5px] font-extrabold" style={{background: ROLE_COLORS[user.role]}}>{user.role}</span>
        </button>
      ))}
    </div>
  </section>
}
