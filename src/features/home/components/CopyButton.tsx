// "Nusxa olish" tugmasi: matnni navigator.clipboard ga yozadi.
import {useState} from "react";

export default function CopyButton({text}: { text: string }) {
  const [isCopied, setIsCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setIsCopied(true);
  }

  return <button type="button" onClick={copy} disabled={!text}
                 className="bp-out h-[42px] cursor-pointer rounded-[12px] border-[1.5px] border-[#15151A] bg-transparent px-[18px] text-[14px] font-bold text-[#15151A] disabled:opacity-50">
    {isCopied ? 'Nusxa olindi' : 'Nusxa olish'}
  </button>
}
