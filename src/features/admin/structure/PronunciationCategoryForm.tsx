// "Yangi talaffuz toifasi" shakli: nomi va tavsifi.
import {useState} from "react";
import {api} from "../../common/api.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";

export default function PronunciationCategoryForm({languageId, onCreated}: { languageId: number, onCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  async function save() {
    if (!title.trim()) throw new Error('Nomini kiriting.');
    await api.post('/pronunciation-categories', {languageId, title: title.trim(), description: description.trim() || undefined});
    setTitle('');
    setDescription('');
    onCreated();
  }

  return <FormCard title="Yangi talaffuz toifasi" buttonText="Qo'shish" okText="Qo'shildi." onSubmit={save}>
    <div className="flex flex-wrap gap-[14px]">
      <Field id="pron-cat-title" label="Nomi" value={title} onChange={setTitle} placeholder="Masalan: Britancha"/>
      <Field id="pron-cat-description" label="Tavsif" value={description} onChange={setDescription} placeholder="Qisqa izoh"/>
    </div>
  </FormCard>
}
