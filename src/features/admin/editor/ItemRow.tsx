// Ma'no bloklaridagi bitta qator: asosiy matn, kulrang izoh va o'chirish tugmasi.
import DeleteButton from "../ui/DeleteButton.tsx";

export default function ItemRow({text, note, onRemove}: { text: string, note: string, onRemove: () => Promise<void> }) {
  return <div className="bp-row flex flex-wrap items-center gap-x-[18px] gap-y-2 border-b border-[rgba(21,21,26,.18)] p-3">
    <span className="flex-[1_1_180px] text-[17px] font-extrabold">{text}</span>
    <span className="flex-[1_1_160px] text-[14px] font-semibold text-[#4A4A52]">{note}</span>
    <DeleteButton onConfirm={onRemove}/>
  </div>
}
