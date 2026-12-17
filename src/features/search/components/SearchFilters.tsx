// Qidiruv filtrlari: TIL (lug'at yo'nalishi), SO'Z TURI va LUG'AT.
// TIL va LUG'AT ikkalasi ham dictionaryId ni tanlaydi.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {DictionariesResponse, Dictionary, Language, LanguagesResponse} from "../../words/types.ts";
import DictionaryFilter from "./DictionaryFilter.tsx";
import PartOfSpeechFilter from "./PartOfSpeechFilter.tsx";

interface Props {
  dictionaryId: number;
  partOfSpeechId: number;
  onChange: (dictionaryId: number, partOfSpeechId: number) => void;
}

export default function SearchFilters({dictionaryId, partOfSpeechId, onChange}: Props) {
  const [dictionaries, setDictionaries] = useState<Dictionary[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const selected = dictionaries.find((dictionary) => dictionary.id === dictionaryId);

  useEffect(() => {
    api.get<DictionariesResponse>('/dictionaries', {params: {limit: 100}}).then((response) => setDictionaries(response.data.data));
    api.get<LanguagesResponse>('/languages', {params: {limit: 100}}).then((response) => setLanguages(response.data.data));
  }, []);

  function languageName(id: number) {
    const language = languages.find((item) => item.id === id);
    return language ? language.nativeTitle : '';
  }

  return <div className="flex flex-col gap-[14px]">
    <DictionaryFilter label="TIL" dictionaries={dictionaries} selectedId={dictionaryId} onSelect={(id) => onChange(id, 0)}
                      getName={(dictionary) => `${languageName(dictionary.sourceLanguageId)} → ${languageName(dictionary.targetLanguageId)}`}/>
    <PartOfSpeechFilter languageId={selected ? selected.sourceLanguageId : 0} selectedId={partOfSpeechId} onSelect={(id) => onChange(dictionaryId, id)}/>
    <DictionaryFilter label="LUG'AT" dictionaries={dictionaries} selectedId={dictionaryId} onSelect={(id) => onChange(id, 0)}
                      getName={(dictionary) => dictionary.title}/>
  </div>
}
