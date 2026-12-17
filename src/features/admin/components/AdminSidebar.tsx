// Admin panelning qora yon menyusi: logo, bo'limlar, foydalanuvchi kartasi.
// "FAQAT ADMIN" bo'limi TEACHER uchun ko'rinmaydi.
import {useContext} from "react";
import {Link} from "react-router";
import {AuthContext} from "../../common/contexts/AuthContext.ts";
import {isAdmin} from "../roles.ts";
import SideLink from "./SideLink.tsx";
import UserCard from "./UserCard.tsx";

export default function AdminSidebar() {
  const {user, logout} = useContext(AuthContext);

  return <aside className="flex w-full flex-col gap-6 bg-[#15151A] px-[18px] py-7 text-[#F4F1EA] md:w-[260px] md:flex-[0_0_260px]">
    <Logo/>
    <nav className="flex flex-col gap-[3px]" aria-label="Admin bo'limlari">
      <GroupTitle text="KONTENT"/>
      <SideLink to="/admin" label="Umumiy ko'rinish" end/>
      <SideLink to="/admin/words" label="So'zlar"/>
      <SideLink to="/admin/dictionaries" label="Lug'atlar va tillar"/>
      <SideLink to="/admin/structure" label="Lug'at tuzilmasi"/>
      {user && isAdmin(user.role) && <>
        <GroupTitle text="FAQAT ADMIN"/>
        <SideLink to="/admin/users" label="Foydalanuvchilar"/>
        <SideLink to="/admin/roles" label="Rollar va ruxsatlar"/>
      </>}
    </nav>
    <div className="mt-auto flex flex-col gap-3">
      <UserCard/>
      <Link to="/" className="bp-side flex items-center justify-between rounded-[12px] px-4 py-3 text-[14px] font-bold text-[#B4B4BC]">
        Saytga qaytish
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"></path></svg>
      </Link>
      <button type="button" onClick={logout}
              className="bp-side cursor-pointer rounded-[12px] border-0 bg-transparent px-4 py-3 text-left text-[14px] font-bold text-[#B4B4BC]">
        Chiqish
      </button>
    </div>
  </aside>
}

function Logo() {
  return <Link to="/admin" className="flex items-center gap-3 px-2 text-[#F4F1EA]">
    <span className="size-[34px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff,#E4E0D6_35%,#6E6E76_78%,#2A2A30)]"></span>
    <span className="flex flex-col leading-[1.1]">
      <span className="font-serif text-[26px]">Tilmoch</span>
      <span className="text-[12px] font-extrabold tracking-[.08em] text-[#FF6A4A]">ADMIN</span>
    </span>
  </Link>
}

function GroupTitle({text}: {text: string}) {
  return <span className="px-4 pt-[18px] pb-[6px] text-[11.5px] font-extrabold tracking-[.1em] text-[#A4A4AC]">{text}</span>;
}
