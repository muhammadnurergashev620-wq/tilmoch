// Yangi ro'yxat yaratish formasi: nomi va turkumi, POST /word-lists.
import {useState, type FormEvent} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Category, WordList} from "../types.ts";
import CategorySelect from "./CategorySelect.tsx";

export default function CreateListForm({categories, onCreated}: { categories: Category[], onCreated: (listId: number) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(0);
  const [errorText, setErrorText] = useState('');

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      const response = await api.post<WordList>('/word-lists', {title, categoryId: categoryId || categories[0].id});
      setIsOpen(false);
      onCreated(response.data.id);
    } catch (error) {
      setErrorText(getErrorText(error));
    }
  }

  if (categories.length === 0) return <p className="m-0 text-[14.5px] text-[#4A4A52]">Ro'yxat yaratish uchun avval turkum yarating.</p>;
  if (!isOpen) return <button type="button" onClick={() => setIsOpen(true)} className="bp-out h-[52px] cursor-pointer self-start rounded-[14px] border-[1.5px] border-dashed border-[#15151A] bg-transparent px-6 text-[15px] font-extrabold text-[#15151A]">+ Yangi ro'yxat</button>;

  return <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-[22px] border-[1.5px] border-[#15151A] bg-[#FFFDF8] p-5">
    <span className="font-serif text-[28px] leading-none">Yangi ro'yxat</span>
    <input value={title} onChange={(event) => setTitle(event.target.value)} required placeholder="Nomi, masalan: Sayohat uchun" aria-label="Ro'yxat nomi"
           className="bp-in h-[48px] rounded-[12px] border-[1.5px] border-[rgba(21,21,26,.22)] bg-[#FFFDF8] px-4 text-[15px] font-medium text-[#15151A]"/>
    <CategorySelect categories={categories} value={categoryId} onChange={setCategoryId}/>
    {errorText && <span className="text-[13.5px] font-bold text-[#8A2412]">{errorText}</span>}
    <button type="submit" className="bp-btn h-[48px] cursor-pointer self-start rounded-[12px] border-0 bg-[#15151A] px-5 text-[15px] font-extrabold text-[#F4F1EA]">Yaratish</button>
  </form>
}
