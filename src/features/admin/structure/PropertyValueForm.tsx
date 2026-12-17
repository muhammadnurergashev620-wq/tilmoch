// "Toifaga qiymat qo'shish" shakli: toifani tanlab, yangi qiymat yozish.
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {PropertyCategory} from "../types.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";

export default function PropertyValueForm({categories, onCreated}: { categories: PropertyCategory[], onCreated: () => void }) {
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [value, setValue] = useState('');

  async function save() {
    if (!value.trim()) throw new Error('Qiymatni kiriting.');
    await api.post('/properties', {categoryId, value: value.trim()});
    setValue('');
    onCreated();
  }

  return <FormCard title="Toifaga qiymat qo'shish" buttonText="Qiymat qo'shish" okText="Qiymat qo'shildi." onSubmit={save}>
    <ChipRow label="Toifa">
      {categories.map((category) => <Chip key={category.id} isActive={category.id === categoryId} onClick={() => setCategoryId(category.id)}>{category.title}</Chip>)}
    </ChipRow>
    <Field id="property-value" label="Qiymat" value={value} onChange={setValue} placeholder="Masalan: Hozirgi"/>
  </FormCard>
}
