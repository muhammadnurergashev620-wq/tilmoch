// Sahifa topilmasa yoki kutilmagan xato bo'lsa ko'rsatiladigan sahifa.
import {isRouteErrorResponse, Link, useRouteError} from "react-router";

export default function ErrorPage() {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 py-16 text-center font-sans text-[#15151A]">
    <h1 className="m-0 font-serif text-[48px] leading-none font-normal md:text-[72px]">
      {isNotFound ? 'Sahifa topilmadi' : 'Nimadir xato ketdi'}
    </h1>
    <p className="m-0 max-w-[520px] text-[16px] text-[#4A4A52]">
      {isNotFound ? "Bunday sahifa yo'q." : "Sahifani yangilab ko'ring."}
    </p>
    <Link to="/" className="bp-btn flex h-[52px] items-center rounded-[14px] bg-[#15151A] px-6 font-extrabold text-[#F4F1EA]">
      Bosh sahifaga
    </Link>
  </div>
}
