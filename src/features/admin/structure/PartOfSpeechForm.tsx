// "Yangi so'z turi" shakli: nomi, qisqartmasi va tavsifi.
import {useState} from "react";
import {api} from "../../common/api.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";

export default function PartOfSpeechForm({languageId, onCreated}: { languageId: number, onCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [shortTitle, setShortTitle] = useState('');
  const [description, setDescription] = useState('');

  async function save() {
    if (!title.trim()) throw new Error('Nomini kiriting.');
    await api.post('/parts-of-speech', {languageId, title: title.trim(), shortTitle: shortTitle.trim() || undefined, description: description.trim() || undefined});
    setTitle('');
    setShortTitle('');
    setDescription('');
    onCreated();
  }

  return <FormCard title="Yangi so'z turi" buttonText="Qo'shish" okText="So'z turi qo'shildi." onSubmit={save}>
    <div className="flex flex-wrap gap-[14px]">
      <Field id="pos-title" label="Nomi" value={title} onChange={setTitle} placeholder="Masalan: Ot"/>
      <Field id="pos-short" label="Qisqartma" value={shortTitle} onChange={setShortTitle} placeholder="ot"/>
      <Field id="pos-description" label="Tavsif" value={description} onChange={setDescription} placeholder="Qisqa izoh"/>
    </div>
  </FormCard>
}
