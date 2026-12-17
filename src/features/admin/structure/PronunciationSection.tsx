// Talaffuz toifalari bo'limi: ro'yxat va "Yangi talaffuz toifasi" shakli.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {ListResponse, PronunciationCategory} from "../types.ts";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import Hint from "../ui/Hint.tsx";
import EmptyLanguage from "../ui/EmptyLanguage.tsx";
import {deleteRequest} from "../deleteRequest.ts";
import PronunciationCategoryRow from "./PronunciationCategoryRow.tsx";
import PronunciationCategoryForm from "./PronunciationCategoryForm.tsx";

export default function PronunciationSection({languageId}: { languageId: number }) {
  const [items, setItems] = useState<PronunciationCategory[] | null>(null);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    api.get<ListResponse<PronunciationCategory>>('/pronunciation-categories', {params: {languageId, limit: 100}})
      .then((response) => setItems(response.data.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [languageId, refreshCount]);

  const refresh = () => setRefreshCount(refreshCount + 1);
  const remove = (item: PronunciationCategory) => deleteRequest(`/pronunciation-categories/${item.id}`, setErrorText, refresh);

  if (!items) return errorText ? <Message errorText={errorText}/> : <Loading/>;
  return <div className="flex flex-col gap-[18px]">
    <Hint>Talaffuz toifasi: so'zning qaysi talaffuz turi (masalan, britancha yoki amerikacha) ekanini bildiradi.</Hint>
    {items.length === 0 && <EmptyLanguage/>}
    <div className={items.length > 0 ? 'border-t-[1.5px] border-[#15151A]' : ''}>
      {items.map((item) => <PronunciationCategoryRow key={item.id} item={item} onRemove={() => remove(item)}/>)}
    </div>
    <Message errorText={errorText}/>
    <PronunciationCategoryForm languageId={languageId} onCreated={refresh}/>
  </div>
}
