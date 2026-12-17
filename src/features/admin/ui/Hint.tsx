// Kulrang kichik izoh matni.
import type {ReactNode} from "react";

export default function Hint({children}: { children: ReactNode }) {
  return <span className="text-[14px] leading-normal font-semibold text-[#4A4A52]">{children}</span>;
}
