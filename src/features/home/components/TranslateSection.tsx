// Bosh sahifaning birinchi bo'limi: sarlavha va tarjima bloki. Lug'at va tillar shu yerda olinadi.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {DictionariesResponse, Dictionary, Language, LanguagesResponse} from "../../words/types.ts";
import Translator from "./Translator.tsx";

export default function TranslateSection() {
  const [dictionaries, setDictionaries] = useState<Dictionary[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [dictionaryId, setDictionaryId] = useState(0);

  useEffect(() => {
    api.get<DictionariesResponse>('/dictionaries', {params: {limit: 100}}).then((response) => setDictionaries(response.data.data));
    api.get<LanguagesResponse>('/languages', {params: {limit: 100}}).then((response) => setLanguages(response.data.data));
  }, []);

  const dictionary = dictionaries.find((item) => item.id === dictionaryId) || dictionaries[0];

  return <section className="mx-auto flex max-w-[1280px] flex-col gap-7 px-4 pt-10 pb-12 md:px-8 md:pt-14">
    <div className="flex flex-wrap items-end justify-between gap-5">
      <h1 className="bp-up m-0 max-w-[780px] font-serif text-[52px] leading-[.95] font-normal tracking-[-0.025em] md:text-[84px]">
        Yozing, <em className="text-[#D63B1F]">tarjimasi shu zahoti.</em>
      </h1>
      <span className="max-w-[340px] text-[16px] leading-[1.6] text-[#4A4A52]">Tarjima yonida ma'no, misollar va ro'yxatga saqlash.</span>
    </div>
    {dictionary
      ? <Translator key={dictionary.id} dictionaries={dictionaries} languages={languages} dictionary={dictionary} onSelectDictionary={setDictionaryId}/>
      : <p className="text-[16px] font-semibold text-[#5C5C64]">Yuklanmoqda...</p>}
  </section>
}
