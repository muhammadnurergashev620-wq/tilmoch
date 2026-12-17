// Nomi, soni va ostida chiziq (progress bar) bo'lgan qator.
interface Props {
  title: string;
  info: string;
  percent: number;
  color: string;
}

export default function BarRow({title, info, percent, color}: Props) {
  return <div className="bp-row flex flex-col gap-2 border-b border-[rgba(21,21,26,.18)] px-3 py-4">
    <div className="flex flex-wrap justify-between gap-3">
      <span className="text-[17px] font-extrabold">{title}</span>
      <span className="text-[14px] font-bold text-[#4A4A52]">{info}</span>
    </div>
    <span className="block h-2 overflow-hidden rounded-full bg-[rgba(21,21,26,.12)]">
      <span className="block h-full rounded-full" style={{width: `${percent}%`, background: color}}></span>
    </span>
  </div>
}
