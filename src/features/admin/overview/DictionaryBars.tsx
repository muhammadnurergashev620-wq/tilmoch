// Lug'atlar: har biridagi so'z soni (wordCount) va holati (faol/nofaol) chiziq bilan.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {Dictionary, ListResponse} from "../types.ts";
import SectionTitle from "../ui/SectionTitle.tsx";
import Hint from "../ui/Hint.tsx";
import BarRow from "./BarRow.tsx";

export default function DictionaryBars() {
  const [dictionaries, setDictionaries] = useState<Dictionary[]>([]);

  useEffect(() => {
    api.get<ListResponse<Dictionary>>('/dictionaries', {params: {limit: 100}}).then((response) => setDictionaries(response.data.data));
  }, []);

  const max = Math.max(1, ...dictionaries.map((dictionary) => dictionary.wordCount));

  return <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[14px]">
    <SectionTitle text="Lug'atlar"/>
    <div className="border-t-[1.5px] border-[#15151A]">
      {dictionaries.length === 0 && <div className="py-3"><Hint>Hali lug'at yo'q.</Hint></div>}
      {dictionaries.map((dictionary) => (
        <BarRow key={dictionary.id} title={dictionary.title} color="#D63B1F" percent={Math.round(dictionary.wordCount / max * 100)}
                info={`${dictionary.wordCount} ta so'z · ${dictionary.isActive ? 'faol' : 'nofaol'}`}/>
      ))}
    </div>
  </div>
}
