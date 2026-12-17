// "Yangi toifa" shakli: toifa nomi va tanlash turi.
import {useState} from "react";
import {api} from "../../common/api.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import YesNoChips from "../ui/YesNoChips.tsx";

export default function CategoryForm({languageId, onCreated}: { languageId: number, onCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [isMutuallyExclusive, setIsMutuallyExclusive] = useState(true);

  async function save() {
    if (!title.trim()) throw new Error('Toifa nomini kiriting.');
    await api.post('/property-categories', {languageId, title: title.trim(), isMutuallyExclusive});
    setTitle('');
    onCreated();
  }

  return <FormCard title="Yangi toifa" buttonText="Toifa qo'shish" okText="Toifa qo'shildi." onSubmit={save}>
    <Field id="category-title" label="Toifa nomi" value={title} onChange={setTitle} placeholder="Masalan: Zamon"/>
    <YesNoChips label="Tanlash turi" yesText="Bittasini tanlash" noText="Bir nechtasini tanlash" value={isMutuallyExclusive} onChange={setIsMutuallyExclusive}/>
  </FormCard>
}
