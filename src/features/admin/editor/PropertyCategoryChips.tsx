// Bitta xususiyat toifasining qiymatlari. "Bittasini tanlash" toifasida yangisidan oldin eskisi o'chiriladi.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {ListResponse, Property, PropertyCategory} from "../types.ts";
import type {Meaning} from "../wordTypes.ts";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";
import Message from "../ui/Message.tsx";

export default function PropertyCategoryChips({category, meaning, onChanged}: { category: PropertyCategory, meaning: Meaning, onChanged: () => void }) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isBusy, setIsBusy] = useState(false);
  const [errorText, setErrorText] = useState('');
  const selectedIds = meaning.properties.map((link) => link.propertyId);

  useEffect(() => {
    api.get<ListResponse<Property>>('/properties', {params: {categoryId: category.id, limit: 100}}).then((response) => setProperties(response.data.data));
  }, [category.id]);

  async function toggle(property: Property) {
    setIsBusy(true);
    try {
      await saveToggle(meaning.id, property.id, selectedIds, category.isMutuallyExclusive ? properties : []);
      onChanged();
    } catch (error) {
      setErrorText(getErrorText(error));
    }
    setIsBusy(false);
  }

  return <ChipRow label={`${category.title} ${category.isMutuallyExclusive ? '(bittasi)' : '(bir nechtasi)'}`}>
    {properties.map((property) => <Chip key={property.id} small isActive={selectedIds.includes(property.id)} disabled={isBusy} onClick={() => toggle(property)}>{property.value}</Chip>)}
    <Message errorText={errorText}/>
  </ChipRow>
}

// Yoqilgan bo'lsa o'chiradi; aks holda (kerak bo'lsa toifadagi eski qiymatni o'chirib) yoqadi.
async function saveToggle(meaningId: number, propertyId: number, selectedIds: number[], exclusiveProperties: Property[]) {
  const url = `/meanings/${meaningId}/properties/`;
  if (selectedIds.includes(propertyId)) {
    await api.delete(url + propertyId);
    return;
  }
  for (const old of exclusiveProperties) {
    if (selectedIds.includes(old.id)) await api.delete(url + old.id);
  }
  await api.put(url + propertyId);
}
