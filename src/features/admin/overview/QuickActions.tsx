// Tezkor tugmalar: yangi so'z, yangi lug'at va (faqat ADMIN uchun) foydalanuvchi qo'shish.
import {Link} from "react-router";

const outline = 'bp-out flex h-[52px] items-center rounded-[14px] border-[1.5px] border-[#15151A] px-[26px] text-[15px] font-extrabold text-[#15151A]';

export default function QuickActions({canSeeUsers}: { canSeeUsers: boolean }) {
  return <div className="flex flex-wrap gap-3">
    <Link to="/admin/words/new" className="bp-btn flex h-[52px] items-center rounded-[14px] bg-[#15151A] px-[26px] text-[15px] font-extrabold text-[#F4F1EA]">+ Yangi so'z</Link>
    <Link to="/admin/dictionaries" className={outline}>+ Yangi lug'at</Link>
    {canSeeUsers && <Link to="/admin/users" className={outline}>+ Foydalanuvchi qo'shish</Link>}
  </div>
}
