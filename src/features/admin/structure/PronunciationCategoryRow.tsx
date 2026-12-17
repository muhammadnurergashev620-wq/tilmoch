// Talaffuz toifalari ro'yxatidagi bitta qator.
import type {PronunciationCategory} from "../types.ts";
import DeleteButton from "../ui/DeleteButton.tsx";

export default function PronunciationCategoryRow({item, onRemove}: { item: PronunciationCategory, onRemove: () => Promise<void> }) {
  return <div className="bp-row flex flex-wrap items-center gap-x-[18px] gap-y-[10px] border-b border-[rgba(21,21,26,.18)] px-3 py-4">
    <span className="flex-[1_1_200px] font-serif text-[32px] leading-none">{item.title}</span>
    <span className="flex-[1_1_220px] text-[14.5px] font-semibold text-[#4A4A52]">{item.description || "Tavsif yo'q"}</span>
    <DeleteButton onConfirm={onRemove}/>
  </div>
}
