// Sahifa ichidagi bo'lim sarlavhasi (masalan: "Lug'atlar", "Tillar").
export default function SectionTitle({text}: { text: string }) {
  return <h2 className="m-0 font-serif text-[32px] leading-none font-normal">{text}</h2>;
}
