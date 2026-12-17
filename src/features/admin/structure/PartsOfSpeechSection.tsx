// So'z turlari bo'limi: kartalar, har biriga xususiyat toifalarini biriktirish va yangi so'z turi shakli.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {ListResponse, PartOfSpeech, PropertyCategory} from "../types.ts";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import Hint from "../ui/Hint.tsx";
import EmptyLanguage from "../ui/EmptyLanguage.tsx";
import PartOfSpeechCard from "./PartOfSpeechCard.tsx";
import PartOfSpeechForm from "./PartOfSpeechForm.tsx";

export default function PartsOfSpeechSection({languageId}: { languageId: number }) {
  const [items, setItems] = useState<PartOfSpeech[] | null>(null);
  const [categories, setCategories] = useState<PropertyCategory[]>([]);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    const params = {languageId, limit: 100};
    api.get<ListResponse<PropertyCategory>>('/property-categories', {params}).then((response) => setCategories(response.data.data));
    api.get<ListResponse<PartOfSpeech>>('/parts-of-speech', {params})
      .then((response) => setItems(response.data.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [languageId, refreshCount]);

  const refresh = () => setRefreshCount(refreshCount + 1);
  if (!items) return errorText ? <Message errorText={errorText}/> : <Loading/>;

  return <div className="flex flex-col gap-[18px]">
    <Hint>Har bir so'z turiga qaysi xususiyat toifalari tegishli ekanini belgilang. Tarjimon so'z qo'shganda faqat shu toifalar chiqadi.</Hint>
    {items.length === 0 && <EmptyLanguage/>}
    {items.map((item) => <PartOfSpeechCard key={item.id} item={item} categories={categories} onChanged={refresh}/>)}
    <PartOfSpeechForm languageId={languageId} onCreated={refresh}/>
  </div>
}
