// Sahifa oxiridagi qora banner: "Bugun yangi so'z o'rganing" va ro'yxatlarga havola.
import {Link} from "react-router";

export default function CtaBanner() {
  return <section className="mx-auto max-w-[1280px] px-4 pt-12 pb-20 md:px-8">
    <div className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[28px] bg-[#15151A] p-8 md:rounded-[36px] md:p-16">
      <span className="absolute -top-[100px] -right-[70px] size-[320px] rounded-full bg-[rgba(244,241,234,.06)]"></span>
      <span className="absolute -bottom-[120px] left-[44%] size-[240px] rounded-full bg-[rgba(255,106,74,.14)]"></span>
      <div className="relative flex max-w-[700px] flex-col gap-[14px]">
        <h2 className="m-0 font-serif text-[44px] leading-[.98] font-normal tracking-[-0.02em] text-[#F4F1EA] md:text-[72px]">
          Bugun yangi so'z <em className="text-[#FF6A4A]">o'rganing.</em>
        </h2>
        <p className="m-0 text-[17px] leading-[1.6] text-[#B4B4BC]">So'zlarni ro'yxatga saqlang va qaysilarini bilishingizni belgilab boring.</p>
      </div>
      <Link to="/lists" className="bp-pap relative flex h-[62px] items-center gap-3 rounded-[16px] bg-[#F4F1EA] px-8 text-[17px] font-extrabold text-[#15151A]">
        Ro'yxatlarni ochish &rarr;
      </Link>
    </div>
  </section>
}
