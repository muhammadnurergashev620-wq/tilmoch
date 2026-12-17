// Kirish va ro'yxatdan o'tish sahifalarining umumiy ko'rinishi: chapda qora panel, o'ngda forma.
import type {ReactNode} from "react";
import {Link} from "react-router";
import DecorCards from "./DecorCards.tsx";
import AuthTitle from "./AuthTitle.tsx";
import AuthLink from "./AuthLink.tsx";

interface Props {
  title: string;
  text: string;
  linkQuestion: string;
  linkText: string;
  linkTo: string;
  children: ReactNode;
}

export default function AuthLayout({title, text, linkQuestion, linkText, linkTo, children}: Props) {
  return <div className="flex min-h-screen flex-wrap bg-[#F4F1EA] font-sans text-[#15151A]">
    <div className="relative flex min-w-0 flex-[1_1_600px] flex-col justify-between gap-7 overflow-hidden bg-[#15151A] px-6 py-8 md:min-h-screen md:px-16 md:py-10">
      <Link to="/" className="flex items-center gap-3 text-[#F4F1EA]">
        <span className="size-[34px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff,#E4E0D6_35%,#6E6E76_78%,#2A2A30)]"></span>
        <span className="font-serif text-[28px] tracking-[-0.01em]">Tilmoch</span>
      </Link>
      <div className="flex max-w-[600px] flex-col gap-[22px]">
        <h1 className="bp-up m-0 font-serif text-[52px] leading-[.96] font-normal tracking-[-0.02em] text-[#F4F1EA] md:text-[88px]">
          Har bir so'zning <em className="text-[#FF6A4A]">to'liq ma'nosi.</em>
        </h1>
        <p className="bp-up m-0 max-w-[460px] text-[17px] leading-[1.6] text-[#B4B4BC]">Tarjima, talaffuz, sinonim va misollar. So'zlarni ro'yxatga saqlab, o'rganing.</p>
      </div>
      <DecorCards/>
    </div>
    <div className="flex min-w-0 flex-[1_1_480px] items-center justify-center px-5 py-12 md:px-8">
      <div className="bp-up flex w-full max-w-[410px] flex-col gap-[22px]">
        <AuthTitle title={title} text={text}/>
        {children}
        <AuthLink text={linkQuestion} linkText={linkText} to={linkTo}/>
      </div>
    </div>
  </div>
}
