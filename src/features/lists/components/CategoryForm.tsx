// Yangi turkum yaratish formasi: nomi va lug'atni tanlash, POST /word-list-categories.
import {useState, type FormEvent} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Category} from "../types.ts";
import DictionarySelect from "./DictionarySelect.tsx";

export default function CategoryForm({onCreated}: { onCreated: (categoryId: number) => void }) {
  const [title, setTitle] = useState('');
  const [dictionaryId, setDictionaryId] = useState(0);
  const [errorText, setErrorText] = useState('');

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      const response = await api.post<Category>('/word-list-categories', {title, dictionaryId});
      onCreated(response.data.id);
    } catch (error) {
      setErrorText(getErrorText(error));
    }
  }

  return <form onSubmit={handleSubmit} className="flex max-w-[520px] flex-col gap-3 rounded-[22px] border-[1.5px] border-[#15151A] bg-[#FFFDF8] p-5">
    <span className="font-serif text-[28px] leading-none">Yangi turkum</span>
    <input value={title} onChange={(event) => setTitle(event.target.value)} required placeholder="Nomi, masalan: Kundalik" aria-label="Turkum nomi"
           className="bp-in h-[48px] rounded-[12px] border-[1.5px] border-[rgba(21,21,26,.22)] bg-[#FFFDF8] px-4 text-[15px] font-medium text-[#15151A]"/>
    <DictionarySelect value={dictionaryId} onChange={setDictionaryId}/>
    {errorText && <span className="text-[13.5px] font-bold text-[#8A2412]">{errorText}</span>}
    <button type="submit" className="bp-btn h-[48px] cursor-pointer self-start rounded-[12px] border-0 bg-[#15151A] px-5 text-[15px] font-extrabold text-[#F4F1EA]">Yaratish</button>
  </form>
}
