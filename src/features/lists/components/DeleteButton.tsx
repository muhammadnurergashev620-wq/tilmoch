// O'chirish tugmasi: avval "Rostdan o'chirilsinmi?" deb so'raydi, "Ha" bosilsa DELETE yuboradi.
import {useState} from "react";
import {api, getErrorText} from "../../common/api.ts";

export default function DeleteButton({url, text, onDone}: { url: string, text: string, onDone: () => void }) {
  const [isAsking, setIsAsking] = useState(false);
  const [errorText, setErrorText] = useState('');

  async function remove() {
    try {
      await api.delete(url);
      onDone();
    } catch (error) {
      setErrorText(getErrorText(error));
    }
    setIsAsking(false);
  }

  if (!isAsking) {
    return <span className="flex flex-col gap-1">
      <button type="button" onClick={() => setIsAsking(true)} className="bp-l cursor-pointer border-0 bg-transparent p-0 text-left text-[13.5px] font-bold text-[#15151A] underline underline-offset-[3px]">{text}</button>
      {errorText && <span className="text-[13px] font-bold text-[#8A2412]">{errorText}</span>}
    </span>
  }

  return <span className="flex flex-wrap items-center gap-2 text-[13.5px] font-bold">
    <span className="text-[#8A2412]">Rostdan o'chirilsinmi?</span>
    <button type="button" onClick={remove} className="cursor-pointer rounded-full border-[1.5px] border-[#D63B1F] bg-[#D63B1F] px-3 py-1 text-[#F4F1EA]">Ha</button>
    <button type="button" onClick={() => setIsAsking(false)} className="cursor-pointer rounded-full border-[1.5px] border-[#15151A] bg-transparent px-3 py-1 text-[#15151A]">Yo'q</button>
  </span>
}
