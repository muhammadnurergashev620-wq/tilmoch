// Bosh sahifa bo'limlarining katta sarlavhasi.
import type {ReactNode} from "react";

export default function SectionTitle({children}: { children: ReactNode }) {
  return <h2 className="m-0 font-serif text-[40px] leading-none font-normal tracking-[-0.02em] md:text-[56px]">{children}</h2>
}
