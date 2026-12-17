// "Yangi lug'at" shakli: nomi, tavsifi, manba va maqsad tili, holati.
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {Language} from "../types.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import YesNoChips from "../ui/YesNoChips.tsx";
import LanguageChips from "./LanguageChips.tsx";

export default function DictionaryForm({languages, onCreated}: { languages: Language[], onCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [sourceId, setSourceId] = useState(0);
  const [targetId, setTargetId] = useState(0);
  const [isActive, setIsActive] = useState(true);

  async function save() {
    if (!title.trim()) throw new Error("Lug'at nomini kiriting.");
    if (!sourceId || !targetId) throw new Error('Manba va maqsad tilini tanlang.');
    if (sourceId === targetId) throw new Error("Manba va maqsad tili bir xil bo'lmasligi kerak.");
    await api.post('/dictionaries', {title: title.trim(), description: description.trim() || undefined, sourceLanguageId: sourceId, targetLanguageId: targetId, isActive});
    setTitle('');
    setDescription('');
    onCreated();
  }

  return <FormCard title="Yangi lug'at" buttonText="Lug'at yaratish" okText="Lug'at yaratildi." onSubmit={save}>
    <Field id="dictionary-title" label="Nomi" value={title} onChange={setTitle} placeholder="English - Russian"/>
    <Field id="dictionary-description" label="Tavsif" value={description} onChange={setDescription} placeholder="Qisqa izoh"/>
    <LanguageChips label="Manba tili" languages={languages} selectedId={sourceId} onSelect={setSourceId}/>
    <LanguageChips label="Maqsad tili" languages={languages} selectedId={targetId} onSelect={setTargetId}/>
    <YesNoChips label="Holati" yesText="Faol" noText="Nofaol" value={isActive} onChange={setIsActive}/>
  </FormCard>
}
