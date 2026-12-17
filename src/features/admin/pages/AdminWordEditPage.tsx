// So'z muharriri: GET /words/:id/full dan hamma narsani yuklaydi, har blok alohida saqlanadi.
import {useEffect, useState} from "react";
import {Link, useParams} from "react-router";
import {api, getErrorText} from "../../common/api.ts";
import type {Dictionary} from "../types.ts";
import type {WordFull} from "../wordTypes.ts";
import PageTitle from "../ui/PageTitle.tsx";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import WordBlock from "../editor/WordBlock.tsx";
import PronunciationBlock from "../editor/PronunciationBlock.tsx";
import MeaningsArea from "../editor/MeaningsArea.tsx";

export default function AdminWordEditPage() {
  const {id} = useParams();
  const [word, setWord] = useState<WordFull | null>(null);
  const [dictionary, setDictionary] = useState<Dictionary | null>(null);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    api.get<WordFull>(`/words/${id}/full`)
      .then((response) => {
        setWord(response.data);
        return api.get<Dictionary>(`/dictionaries/${response.data.dictionaryId}`);
      })
      .then((response) => setDictionary(response.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [id, refreshCount]);

  const refresh = () => setRefreshCount(refreshCount + 1);

  return <>
    <PageTitle title="So'zni tahrirlash" text="Bitta so'zning hamma narsasi shu sahifada: ma'nolar, tarjimalar, misollar, birikmalar, xususiyatlar, mavzular, talaffuz va munosabatlar."/>
    <Link to="/admin/words" className="bp-l self-start text-[14.5px] font-bold text-[#4A4A52]">← Barcha so'zlar</Link>
    {(!word || !dictionary) && (errorText ? <Message errorText={errorText}/> : <Loading/>)}
    {word && dictionary && <>
      <WordBlock word={word} dictionary={dictionary} onChanged={refresh}/>
      <PronunciationBlock word={word} languageId={dictionary.sourceLanguageId} onChanged={refresh}/>
      <MeaningsArea word={word} languageId={dictionary.sourceLanguageId} onChanged={refresh}/>
    </>}
  </>
}
