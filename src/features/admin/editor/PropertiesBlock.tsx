// "Xususiyatlar va mavzular" bloki: til bo'yicha toifalar va mavzularni yuklab, chip bilan yoqadi/o'chiradi.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {Domain, ListResponse, PropertyCategory} from "../types.ts";
import type {Meaning} from "../wordTypes.ts";
import Card from "../ui/Card.tsx";
import Hint from "../ui/Hint.tsx";
import PropertyCategoryChips from "./PropertyCategoryChips.tsx";
import DomainChips from "./DomainChips.tsx";

export default function PropertiesBlock({meaning, languageId, onChanged}: { meaning: Meaning, languageId: number, onChanged: () => void }) {
  const [categories, setCategories] = useState<PropertyCategory[]>([]);
  const [domains, setDomains] = useState<Domain[]>([]);

  useEffect(() => {
    const params = {languageId, limit: 100};
    api.get<ListResponse<PropertyCategory>>('/property-categories', {params}).then((response) => setCategories(response.data.data));
    api.get<ListResponse<Domain>>('/domains', {params}).then((response) => setDomains(response.data.data));
  }, [languageId]);

  return <Card title="Xususiyatlar va mavzular">
    {categories.length === 0 && domains.length === 0 && <Hint>Bu til uchun xususiyat va mavzular hali yo'q («Lug'at tuzilmasi» bo'limida qo'shiladi).</Hint>}
    {categories.map((category) => <PropertyCategoryChips key={category.id} category={category} meaning={meaning} onChanged={onChanged}/>)}
    {domains.length > 0 && <DomainChips domains={domains} meaning={meaning} onChanged={onChanged}/>}
  </Card>
}
