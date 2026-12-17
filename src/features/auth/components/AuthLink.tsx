// Forma ostidagi havola: kirish va ro'yxatdan o'tish sahifalarini bog'laydi.
import {Link} from "react-router";

export default function AuthLink({text, linkText, to}: { text: string, linkText: string, to: string }) {
  return <p className="m-0 text-center text-[14.5px] font-semibold text-[#5C5C64]">
    {text}{' '}
    <Link to={to} className="bp-l font-bold text-[#15151A] underline underline-offset-[3px]">{linkText}</Link>
  </p>
}
