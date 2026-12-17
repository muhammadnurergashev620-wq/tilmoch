// "Yangi ruxsat" shakli: resurs, amal, tavsif va cheklov (hamma / faqat o'qituvchi / faqat talaba).
import {useState} from "react";
import {api} from "../../common/api.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";

const LIMITS = ['Hamma uchun', "Faqat o'qituvchi", 'Faqat talaba'];

export default function PermissionForm({onCreated}: { onCreated: () => void }) {
  const [resource, setResource] = useState('');
  const [action, setAction] = useState('');
  const [description, setDescription] = useState('');
  const [limit, setLimit] = useState(0);

  async function save() {
    if (!resource.trim() || !action.trim()) throw new Error('Resurs va amalni kiriting.');
    await api.post('/permissions', {resource: resource.trim(), action: action.trim(), description: description.trim() || undefined, isTeacherOnly: limit === 1, isStudentOnly: limit === 2});
    setAction('');
    setDescription('');
    onCreated();
  }

  return <FormCard title="Yangi ruxsat" buttonText="Ruxsat qo'shish" okText="Ruxsat qo'shildi." onSubmit={save}>
    <div className="flex flex-wrap gap-[14px]">
      <Field id="permission-resource" label="Resurs" value={resource} onChange={setResource} placeholder="words"/>
      <Field id="permission-action" label="Amal" value={action} onChange={setAction} placeholder="create"/>
      <Field id="permission-description" label="Tavsif" value={description} onChange={setDescription} placeholder="Nima qila oladi"/>
    </div>
    <ChipRow label="Cheklov">
      {LIMITS.map((title, index) => <Chip key={title} isActive={index === limit} onClick={() => setLimit(index)}>{title}</Chip>)}
    </ChipRow>
  </FormCard>
}
