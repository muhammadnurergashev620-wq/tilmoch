// Bosh sahifa pastidagi footer.
import {Link} from "react-router";

export default function Footer() {
  return <footer className="border-t border-[rgba(21,21,26,.14)]">
    <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-8 px-4 py-12 md:px-8">
      <div className="flex max-w-[340px] flex-col gap-[14px]">
        <span className="font-serif text-[40px] leading-none">Tilmoch</span>
        <p className="m-0 text-[14.5px] leading-[1.6] text-[#4A4A52]">Ko'p tilli tarjima lug'ati.</p>
      </div>
      <div className="flex flex-col gap-3 text-[14.5px]">
        <span className="font-extrabold">Sayt</span>
        <Link to="/search" className="bp-l text-[#4A4A52]">Qidiruv</Link>
        <Link to="/lists" className="bp-l text-[#4A4A52]">So'zlar ro'yxati</Link>
      </div>
    </div>
  </footer>
}
