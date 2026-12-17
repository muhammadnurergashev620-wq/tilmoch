// So'z turiga xususiyat toifasini biriktirish yoki olib tashlash chiplari.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {PropertyCategory} from "../types.ts";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";
import Message from "../ui/Message.tsx";

export default function PosCategoryChips({partOfSpeechId, categories}: { partOfSpeechId: number, categories: PropertyCategory[] }) {
  const [linkedIds, setLinkedIds] = useState<number[]>([]);
  const [busyId, setBusyId] = useState(0);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    api.get<{ propertyCategoryId: number }[]>(`/parts-of-speech/${partOfSpeechId}/property-categories`)
      .then((response) => setLinkedIds(response.data.map((link) => link.propertyCategoryId)));
  }, [partOfSpeechId]);

  async function toggle(categoryId: number) {
    const isLinked = linkedIds.includes(categoryId);
    setBusyId(categoryId);
    try {
      await api.request({method: isLinked ? 'delete' : 'put', url: `/parts-of-speech/${partOfSpeechId}/property-categories/${categoryId}`});
      setLinkedIds(isLinked ? linkedIds.filter((id) => id !== categoryId) : [...linkedIds, categoryId]);
    } catch (error) {
      setErrorText(getErrorText(error));
    }
    setBusyId(0);
  }

  return <ChipRow label="Xususiyat toifalari">
    {categories.map((category) => (
      <Chip key={category.id} small isActive={linkedIds.includes(category.id)} disabled={busyId === category.id} onClick={() => toggle(category.id)}>{category.title}</Chip>
    ))}
    <Message errorText={errorText}/>
  </ChipRow>
}
