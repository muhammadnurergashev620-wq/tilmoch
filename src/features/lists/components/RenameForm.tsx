// Nomini o'zgartirish: bosilganda kichik forma ochiladi va PATCH so'rovi yuboriladi.
import {useState, type FormEvent} from "react";
import {api, getErrorText} from "../../common/api.ts";

export default function RenameForm({url, title, onDone}: { url: string, title: string, onDone: () => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(title);
  const [errorText, setErrorText] = useState('');

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      await api.patch(url, {title: newTitle});
      setIsEditing(false);
      onDone();
    } catch (error) {
      setErrorText(getErrorText(error));
    }
  }

  if (!isEditing) {
    return <button type="button" onClick={() => setIsEditing(true)} className="bp-l cursor-pointer border-0 bg-transparent p-0 text-[13.5px] font-bold text-[#15151A] underline underline-offset-[3px]">Nomini o'zgartirish</button>
  }

  return <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
    <input value={newTitle} onChange={(event) => setNewTitle(event.target.value)} required aria-label="Yangi nom"
           className="bp-in h-[38px] min-w-0 rounded-[10px] border-[1.5px] border-[rgba(21,21,26,.3)] bg-[#FFFDF8] px-3 text-[14px] font-semibold text-[#15151A]"/>
    <button type="submit" className="h-[38px] cursor-pointer rounded-[10px] border-0 bg-[#15151A] px-4 text-[13.5px] font-bold text-[#F4F1EA]">Saqlash</button>
    <button type="button" onClick={() => setIsEditing(false)} className="cursor-pointer border-0 bg-transparent text-[13.5px] font-bold text-[#15151A] underline">Bekor</button>
    {errorText && <span className="w-full text-[13px] font-bold text-[#8A2412]">{errorText}</span>}
  </form>
}
