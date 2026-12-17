// Bitta xususiyat toifasi: nomi, tanlash turi va qiymatlari (× bilan o'chiriladi).
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import {deleteRequest} from "../deleteRequest.ts";
import type {ListResponse, Property, PropertyCategory} from "../types.ts";
import DeleteButton from "../ui/DeleteButton.tsx";
import Message from "../ui/Message.tsx";
import Tag from "../ui/Tag.tsx";

interface Props {
  category: PropertyCategory;
  refreshCount: number;
  onChanged: () => void;
}

export default function CategoryCard({category, refreshCount, onChanged}: Props) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    api.get<ListResponse<Property>>('/properties', {params: {categoryId: category.id, limit: 100}})
      .then((response) => setProperties(response.data.data));
  }, [category.id, refreshCount]);

  const removeRequest = (url: string) => deleteRequest(url, setErrorText, onChanged);

  return <div className="flex flex-col gap-4 rounded-[22px] bg-[#EBE7DB] p-6">
    <div className="flex flex-wrap items-center justify-between gap-[10px]">
      <span className="font-serif text-[34px] leading-none">{category.title}</span>
      <DeleteButton onConfirm={() => removeRequest(`/property-categories/${category.id}`)}/>
    </div>
    <span className={`w-fit rounded-full border-[1.5px] border-[#15151A] px-3 py-[5px] text-[12.5px] font-extrabold ${category.isMutuallyExclusive ? 'bg-[#F0D98B]' : 'bg-[#BFD1B8]'}`}>
      {category.isMutuallyExclusive ? 'Bittasini tanlash' : 'Bir nechtasini tanlash mumkin'}
    </span>
    <div className="flex flex-wrap gap-2">
      {properties.map((property) => <Tag key={property.id} text={property.value} onRemove={() => removeRequest(`/properties/${property.id}`)}/>)}
    </div>
    <Message errorText={errorText}/>
  </div>
}
