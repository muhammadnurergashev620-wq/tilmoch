// "Yangi qo'shilgan so'zlar" bo'limi: oxirgi 6 ta so'z.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {DictionariesResponse, Dictionary, Word} from "../../words/types.ts";
import SectionTitle from "./SectionTitle.tsx";
import NewWordRow from "./NewWordRow.tsx";

export default function NewWordsSection({words}: { words: Word[] }) {
  const [dictionaries, setDictionaries] = useState<Dictionary[]>([]);

  useEffect(() => {
    api.get<DictionariesResponse>('/dictionaries', {params: {limit: 100}}).then((response) => setDictionaries(response.data.data));
  }, []);

  function dictionaryTitle(id: number) {
    const dictionary = dictionaries.find((item) => item.id === id);
    return dictionary ? dictionary.title : '';
  }

  return <section className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 pt-14 pb-10 md:px-8 md:pt-[72px]">
    <SectionTitle>Yangi qo'shilgan so'zlar</SectionTitle>
    {words.length === 0 && <p className="m-0 text-[16px] text-[#4A4A52]">Lug'atda hali so'z yo'q.</p>}
    <div className="border-t-[1.5px] border-[#15151A]">
      {words.slice(0, 6).map((word, index) => (
        <NewWordRow key={word.id} word={word} number={index + 1} dictionaryTitle={dictionaryTitle(word.dictionaryId)}/>
      ))}
    </div>
  </section>
}
