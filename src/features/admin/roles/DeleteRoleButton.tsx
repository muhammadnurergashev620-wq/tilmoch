// Rolni o'chirish tugmasi. ADMIN, TEACHER, STUDENT tizim rollari: ularni o'chirishga ruxsat berilmaydi.
import {useState} from "react";
import type {Role} from "../types.ts";
import {deleteRequest} from "../deleteRequest.ts";
import DeleteButton from "../ui/DeleteButton.tsx";
import Message from "../ui/Message.tsx";

const SYSTEM_ROLES = ['ADMIN', 'TEACHER', 'STUDENT'];

export default function DeleteRoleButton({role, onDeleted}: { role: Role, onDeleted: () => void }) {
  const [errorText, setErrorText] = useState('');

  async function remove() {
    if (SYSTEM_ROLES.includes(role.title)) {
      setErrorText(`${role.title} — tizim roli, uni o'chirib bo'lmaydi.`);
      return;
    }
    await deleteRequest(`/roles/${role.id}`, setErrorText, onDeleted);
  }

  return <span className="flex flex-col items-end gap-1">
    <DeleteButton label="Rolni o'chirish" onConfirm={remove}/>
    <Message errorText={errorText}/>
  </span>
}
