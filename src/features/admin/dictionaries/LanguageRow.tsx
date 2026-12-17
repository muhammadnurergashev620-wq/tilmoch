// Tillar ro'yxatidagi bitta qator: nomi, kodi, yo'nalishi va o'chirish tugmasi.
import type {Language} from "../types.ts";
import DeleteButton from "../ui/DeleteButton.tsx";

export default function LanguageRow({language, onRemove}: { language: Language, onRemove: () => Promise<void> }) {
  return <div className="bp-row flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[rgba(21,21,26,.18)] px-3 py-[14px]">
    <span className="flex flex-[1_1_140px] flex-col gap-[2px]">
      <span className="text-[17px] font-extrabold">{language.title}</span>
      <span className="text-[14px] font-semibold text-[#4A4A52]">{language.nativeTitle}</span>
    </span>
    <span className="rounded-full bg-[#15151A] px-3 py-[5px] text-[13px] font-extrabold text-[#F4F1EA]">{language.shortCode}</span>
    <span className={`rounded-full border-[1.5px] border-[#15151A] px-3 py-[5px] text-[12.5px] font-extrabold ${language.isRtl ? 'bg-[#F0D98B]' : ''}`}>{language.isRtl ? 'RTL' : 'LTR'}</span>
    <DeleteButton onConfirm={onRemove}/>
  </div>
}
