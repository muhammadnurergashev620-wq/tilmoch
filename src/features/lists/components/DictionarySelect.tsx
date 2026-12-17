// Lug'at tanlash ro'yxati (select). Lug'atlarni o'zi yuklaydi va birinchisini tanlab qo'yadi.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {DictionariesResponse, Dictionary} from "../../words/types.ts";

export default function DictionarySelect({value, onChange}: { value: number, onChange: (dictionaryId: number) => void }) {
  const [dictionaries, setDictionaries] = useState<Dictionary[]>([]);

  useEffect(() => {
    api.get<DictionariesResponse>('/dictionaries', {params: {limit: 100}}).then((response) => {
      setDictionaries(response.data.data);
      if (response.data.data.length > 0) onChange(response.data.data[0].id);
    });
  }, [onChange]);

  return <select value={value} onChange={(event) => onChange(Number(event.target.value))} aria-label="Lug'at"
                 className="bp-in h-[48px] cursor-pointer rounded-[12px] border-[1.5px] border-[rgba(21,21,26,.22)] bg-[#FFFDF8] px-3 text-[15px] font-semibold text-[#15151A]">
    {dictionaries.map((dictionary) => <option key={dictionary.id} value={dictionary.id}>{dictionary.title}</option>)}
  </select>
}
