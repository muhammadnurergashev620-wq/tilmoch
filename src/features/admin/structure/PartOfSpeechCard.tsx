// Bitta so'z turi kartasi: nomi, qisqartmasi, tavsifi va unga biriktirilgan xususiyat toifalari.
import {useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {PartOfSpeech, PropertyCategory} from "../types.ts";
import DeleteButton from "../ui/DeleteButton.tsx";
import Message from "../ui/Message.tsx";
import PosCategoryChips from "./PosCategoryChips.tsx";

interface Props {
  item: PartOfSpeech;
  categories: PropertyCategory[];
  onChanged: () => void;
}

export default function PartOfSpeechCard({item, categories, onChanged}: Props) {
  const [errorText, setErrorText] = useState('');

  async function remove() {
    try {
      await api.delete(`/parts-of-speech/${item.id}`);
      onChanged();
    } catch (error) {
      setErrorText(getErrorText(error));
    }
  }

  return <div className="flex flex-col gap-4 rounded-[22px] bg-[#EBE7DB] p-6">
    <div className="flex flex-wrap items-center justify-between gap-[10px]">
      <span className="flex items-baseline gap-3">
        <span className="font-serif text-[38px] leading-none">{item.title}</span>
        {item.shortTitle && <span className="rounded-full bg-[#15151A] px-3 py-1 text-[13px] font-extrabold text-[#F4F1EA]">{item.shortTitle}</span>}
      </span>
      <DeleteButton onConfirm={remove}/>
    </div>
    <span className="text-[14px] leading-normal font-semibold text-[#4A4A52]">{item.description || "Tavsif yo'q"}</span>
    <PosCategoryChips partOfSpeechId={item.id} categories={categories}/>
    <Message errorText={errorText}/>
  </div>
}
