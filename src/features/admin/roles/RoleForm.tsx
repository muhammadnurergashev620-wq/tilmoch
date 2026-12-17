// "Yangi rol" shakli: nomi va tavsifi (POST /roles).
import {useState} from "react";
import {api} from "../../common/api.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";

export default function RoleForm({onCreated}: { onCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  async function save() {
    if (!title.trim()) throw new Error('Rol nomini kiriting.');
    await api.post('/roles', {title: title.trim(), description: description.trim() || undefined});
    setTitle('');
    setDescription('');
    onCreated();
  }

  return <FormCard title="Yangi rol" buttonText="Qo'shish" okText="Rol qo'shildi." onSubmit={save}>
    <Field id="role-title" label="Nomi" value={title} onChange={setTitle} placeholder="MODERATOR"/>
    <Field id="role-description" label="Tavsif" value={description} onChange={setDescription} placeholder="Qisqa izoh"/>
  </FormCard>
}
