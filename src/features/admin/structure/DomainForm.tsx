// "Yangi mavzu" shakli: nomi va qaysi mavzu ichida joylashishi.
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {Domain} from "../types.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";

export default function DomainForm({languageId, domains, onCreated}: { languageId: number, domains: Domain[], onCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [parentId, setParentId] = useState(0);

  async function save() {
    if (!title.trim()) throw new Error('Mavzu nomini kiriting.');
    await api.post('/domains', {languageId, title: title.trim(), parentId: parentId || undefined});
    setTitle('');
    onCreated();
  }

  return <FormCard title="Yangi mavzu" buttonText="Qo'shish" okText="Mavzu qo'shildi." onSubmit={save}>
    <Field id="domain-title" label="Mavzu nomi" value={title} onChange={setTitle} placeholder="Masalan: Tibbiyot"/>
    <ChipRow label="Ichida joylashadi">
      <Chip isActive={parentId === 0} onClick={() => setParentId(0)}>Asosiy mavzu</Chip>
      {domains.map((domain) => <Chip key={domain.id} isActive={domain.id === parentId} onClick={() => setParentId(domain.id)}>{domain.title}</Chip>)}
    </ChipRow>
  </FormCard>
}
