// Har bir admin sahifasining tepasidagi katta sarlavha va izoh.
interface Props {
  title: string;
  text: string;
}

export default function PageTitle({title, text}: Props) {
  return <div>
    <h1 className="m-0 font-serif text-[44px] leading-none font-normal tracking-[-0.02em] md:text-[56px]">{title}</h1>
    <p className="mt-[10px] mb-0 max-w-[680px] text-[16px] leading-normal text-[#4A4A52]">{text}</p>
  </div>
}
