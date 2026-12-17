// So'zni ro'yxatga qo'shish: ro'yxatni tanlab, POST /word-lists/:id/items yuboriladi.
import {useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import WordListSelect from "./WordListSelect.tsx";

export default function SaveToList({wordId, buttonText}: { wordId: number, buttonText: string }) {
  const [listId, setListId] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [errorText, setErrorText] = useState('');

  async function save() {
    try {
      await api.post(`/word-lists/${listId}/items`, {wordId});
      setIsSaved(true);
      setErrorText('');
    } catch (error) {
      setErrorText(getErrorText(error));
    }
  }

  return <div className="flex flex-wrap items-center gap-2">
    <WordListSelect value={listId} onChange={setListId}/>
    {listId > 0 && <button type="button" onClick={save}
                           className={`h-[42px] cursor-pointer rounded-[12px] border-[1.5px] px-[18px] text-[14px] font-bold text-[#F4F1EA] ${isSaved ? 'border-[#D63B1F] bg-[#D63B1F]' : 'border-[#15151A] bg-[#15151A]'}`}>
      {isSaved ? "Ro'yxatga qo'shildi" : buttonText}
    </button>}
    {errorText && <span className="w-full text-[13.5px] font-bold text-[#8A2412]">{errorText}</span>}
  </div>
}
