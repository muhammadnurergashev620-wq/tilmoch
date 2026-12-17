// Turkum tanlash ro'yxati (select) — yangi ro'yxat qaysi turkumga tushishini tanlash uchun.
import type {Category} from "../types.ts";

export default function CategorySelect({categories, value, onChange}: { categories: Category[], value: number, onChange: (categoryId: number) => void }) {
  return <select value={value} onChange={(event) => onChange(Number(event.target.value))} aria-label="Turkum"
                 className="bp-in h-[48px] cursor-pointer rounded-[12px] border-[1.5px] border-[rgba(21,21,26,.22)] bg-[#FFFDF8] px-3 text-[15px] font-semibold text-[#15151A]">
    {categories.map((category) => <option key={category.id} value={category.id}>{category.title}</option>)}
  </select>
}
