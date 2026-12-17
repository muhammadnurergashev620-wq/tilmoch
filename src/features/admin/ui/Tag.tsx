// Yonida "×" tugmasi bor yorliq (birikma, telefon, xususiyat qiymati).
import {useState} from "react";

export default function Tag({text, onRemove}: { text: string, onRemove: () => Promise<void> }) {
  const [isBusy, setIsBusy] = useState(false);

  async function remove() {
    setIsBusy(true);
    await onRemove();
    setIsBusy(false);
  }

  return <span className="flex items-center gap-[6px] rounded-full border-[1.5px] border-[#15151A] bg-[#F4F1EA] py-[6px] pr-[6px] pl-4 text-[15px] font-bold">
    {text}
    <button type="button" onClick={remove} disabled={isBusy} aria-label={`${text} ni o'chirish`}
            className="size-7 cursor-pointer rounded-full border-0 bg-[#15151A] text-[14px] font-extrabold text-[#F4F1EA] disabled:opacity-50">×</button>
  </span>
}
