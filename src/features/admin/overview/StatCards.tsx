// To'rtta raqam kartasi: so'zlar, ma'nolar, tarjimalar va (faqat ADMIN uchun) foydalanuvchilar.
import {useEffect, useState} from "react";
import {getErrorText} from "../../common/api.ts";
import Message from "../ui/Message.tsx";
import {getTotal} from "./getTotal.ts";

const CARDS = [
  {label: "SO'ZLAR", url: '/words', note: "barcha lug'atlarda", color: '#F0D98B'},
  {label: "MA'NOLAR", url: '/meanings', note: "so'zlarga bog'langan", color: '#AFC8E6'},
  {label: 'TARJIMALAR', url: '/translations', note: "ma'nolarga bog'langan", color: '#F2B8A8'},
  {label: 'FOYDALANUVCHILAR', url: '/users', note: 'hamma rollar', color: '#BFD1B8'},
];

export default function StatCards({canSeeUsers}: { canSeeUsers: boolean }) {
  const [totals, setTotals] = useState<number[]>([]);
  const [errorText, setErrorText] = useState('');
  const cards = canSeeUsers ? CARDS : CARDS.slice(0, 3);

  useEffect(() => {
    const urls = (canSeeUsers ? CARDS : CARDS.slice(0, 3)).map((card) => card.url);
    Promise.all(urls.map((url) => getTotal(url)))
      .then(setTotals)
      .catch((error) => setErrorText(getErrorText(error)));
  }, [canSeeUsers]);

  return <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4">
    {cards.map((card, index) => (
      <div key={card.label} className="flex flex-col gap-[6px] rounded-[22px] border-[1.5px] border-[#15151A] px-6 py-[22px]" style={{background: card.color}}>
        <span className="text-[13px] font-extrabold tracking-[.06em] text-[#4A4A52]">{card.label}</span>
        <span className="font-serif text-[64px] leading-none">{totals.length ? totals[index] : '…'}</span>
        <span className="text-[13.5px] font-semibold text-[#4A4A52]">{card.note}</span>
      </div>
    ))}
    <Message errorText={errorText}/>
  </div>
}
