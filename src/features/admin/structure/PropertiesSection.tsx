// Xususiyatlar bo'limi: toifalar (qiymatlari bilan), yangi toifa va yangi qiymat shakllari.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {ListResponse, PropertyCategory} from "../types.ts";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import Hint from "../ui/Hint.tsx";
import EmptyLanguage from "../ui/EmptyLanguage.tsx";
import CategoryCard from "./CategoryCard.tsx";
import CategoryForm from "./CategoryForm.tsx";
import PropertyValueForm from "./PropertyValueForm.tsx";

export default function PropertiesSection({languageId}: { languageId: number }) {
  const [categories, setCategories] = useState<PropertyCategory[] | null>(null);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    api.get<ListResponse<PropertyCategory>>('/property-categories', {params: {languageId, limit: 100}})
      .then((response) => setCategories(response.data.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [languageId, refreshCount]);

  const refresh = () => setRefreshCount(refreshCount + 1);
  if (!categories) return errorText ? <Message errorText={errorText}/> : <Loading/>;

  return <div className="flex flex-col gap-[18px]">
    <Hint>Toifa «bittasini tanlash» bo'lsa, bir ma'noga shu toifadan faqat bitta qiymat berish mumkin.</Hint>
    {categories.length === 0 && <EmptyLanguage/>}
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-4">
      {categories.map((category) => <CategoryCard key={category.id} category={category} refreshCount={refreshCount} onChanged={refresh}/>)}
    </div>
    <CategoryForm languageId={languageId} onCreated={refresh}/>
    {categories.length > 0 && <PropertyValueForm categories={categories} onCreated={refresh}/>}
  </div>
}
