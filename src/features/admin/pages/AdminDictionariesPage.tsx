// "Lug'atlar va tillar" sahifasi: chapda lug'atlar, o'ngda tillar.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Dictionary, Language, ListResponse} from "../types.ts";
import PageTitle from "../ui/PageTitle.tsx";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import DictionarySection from "../dictionaries/DictionarySection.tsx";
import LanguageSection from "../dictionaries/LanguageSection.tsx";

export default function AdminDictionariesPage() {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [dictionaries, setDictionaries] = useState<Dictionary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    const params = {limit: 100};
    Promise.all([api.get<ListResponse<Language>>('/languages', {params}), api.get<ListResponse<Dictionary>>('/dictionaries', {params})])
      .then(([languagesResponse, dictionariesResponse]) => {
        setLanguages(languagesResponse.data.data);
        setDictionaries(dictionariesResponse.data.data);
      })
      .catch((error) => setErrorText(getErrorText(error)))
      .finally(() => setIsLoading(false));
  }, [refreshCount]);

  const refresh = () => setRefreshCount(refreshCount + 1);

  return <>
    <PageTitle title="Lug'atlar va tillar" text="Qaysi tildan qaysi tilga lug'at borligi. Lug'atni vaqtincha o'chirib qo'yish mumkin, so'zlari saqlanadi."/>
    {isLoading ? <Loading/> : <Message errorText={errorText}/>}
    <div className="flex flex-wrap items-start gap-7">
      <DictionarySection dictionaries={dictionaries} languages={languages} onChanged={refresh}/>
      <LanguageSection languages={languages} onChanged={refresh}/>
    </div>
  </>
}
