// Qum rangli yumaloq blok: admin sahifalaridagi har bir bo'lim shu ichida turadi.
import type {ReactNode} from "react";

export default function Card({title, children}: { title?: string, children: ReactNode }) {
  return <div className="flex min-w-0 flex-col gap-4 rounded-[22px] bg-[#EBE7DB] p-5 md:p-6">
    {title && <h3 className="m-0 font-serif text-[28px] leading-none font-normal md:text-[32px]">{title}</h3>}
    {children}
  </div>
}
