// Qidiruv maydoni: yozish to'xtagach 400ms keyin qidiradi, o'ngda natijalar soni.
import {useEffect, useState} from "react";

interface Props {
  query: string;
  total: number;
  onSearch: (text: string) => void;
}

export default function SearchBox({query, total, onSearch}: Props) {
  const [text, setText] = useState(query);

  useEffect(() => {
    if (text.trim() === query) return;
    const timer = setTimeout(() => onSearch(text.trim()), 400);
    return () => clearTimeout(timer);
  }, [text, query, onSearch]);

  return <div className="bp-box bp-up flex items-center gap-2 rounded-[18px] border-[1.5px] border-[#15151A] bg-[#FFFDF8] py-[7px] pr-[7px] pl-4 md:pl-[22px]">
    <svg className="flex-none" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#15151A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7"></circle>
      <path d="m20 20-3.5-3.5"></path>
    </svg>
    <input type="search" value={text} onChange={(event) => setText(event.target.value)}
           placeholder="So'z yoki iborani yozing…" aria-label="So'z qidirish"
           className="bp-in h-[54px] min-w-0 flex-1 border-0 bg-transparent text-[18px] font-medium text-[#15151A] focus:shadow-none"/>
    <span className="flex h-[54px] flex-none items-center rounded-[12px] bg-[#15151A] px-4 text-[15px] font-bold whitespace-nowrap text-[#F4F1EA] md:px-[26px] md:text-[16px]">
      {total} ta natija
    </span>
  </div>
}
