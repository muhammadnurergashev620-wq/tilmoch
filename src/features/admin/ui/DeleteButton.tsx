// O'chirish tugmasi: birinchi bosishda tasdiq so'raydi, "Ha" bosilganda onConfirm chaqiriladi.
import {useState} from "react";

interface Props {
  onConfirm: () => Promise<void>;
  question?: string;
  label?: string;
  disabled?: boolean;
}

export default function DeleteButton({onConfirm, question = "Rostdan o'chirasizmi?", label = "O'chirish", disabled}: Props) {
  const [isAsking, setIsAsking] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  async function confirm() {
    setIsBusy(true);
    await onConfirm();
    setIsBusy(false);
    setIsAsking(false);
  }

  const pill = 'h-9 cursor-pointer rounded-full border-[1.5px] px-[14px] text-[13px] font-bold disabled:cursor-default disabled:opacity-50';
  if (!isAsking) {
    return <button type="button" onClick={() => setIsAsking(true)} disabled={disabled} className={`${pill} border-[#15151A] bg-transparent text-[#15151A]`}>{label}</button>;
  }
  return <span className="flex flex-wrap items-center gap-2">
    <span className="text-[13px] font-bold text-[#B3321A]">{question}</span>
    <button type="button" onClick={confirm} disabled={isBusy} className={`${pill} border-[#B3321A] bg-[#B3321A] text-[#F4F1EA]`}>Ha, o'chirish</button>
    <button type="button" onClick={() => setIsAsking(false)} className={`${pill} border-[#15151A] bg-transparent text-[#15151A]`}>Bekor</button>
  </span>
}
