// Bitta resurs (masalan, words) ruxsatlari: yoqilgani rolga biriktirilgan.
import {useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Permission} from "../types.ts";
import Chip from "../ui/Chip.tsx";
import Message from "../ui/Message.tsx";

interface Props {
  roleId: number;
  resource: string;
  permissions: Permission[];
  linkedIds: number[];
  onToggled: (permissionId: number) => void;
}

export default function PermissionGroup({roleId, resource, permissions, linkedIds, onToggled}: Props) {
  const [busyId, setBusyId] = useState(0);
  const [errorText, setErrorText] = useState('');

  async function toggle(permissionId: number) {
    setBusyId(permissionId);
    try {
      await api.request({method: linkedIds.includes(permissionId) ? 'delete' : 'put', url: `/roles/${roleId}/permissions/${permissionId}`});
      onToggled(permissionId);
    } catch (error) {
      setErrorText(getErrorText(error));
    }
    setBusyId(0);
  }

  return <div className="flex flex-col gap-4 rounded-[22px] bg-[#EBE7DB] p-6">
    <span className="font-serif text-[30px] leading-none">{resource}</span>
    <div className="flex flex-wrap gap-[10px]">
      {permissions.map((permission) => <Chip key={permission.id} small isActive={linkedIds.includes(permission.id)} disabled={busyId === permission.id} onClick={() => toggle(permission.id)}>{getPermissionLabel(permission)}</Chip>)}
    </div>
    <Message errorText={errorText}/>
  </div>
}

function getPermissionLabel(permission: Permission) {
  if (permission.isTeacherOnly) return `${permission.action} · faqat o'qituvchi`;
  if (permission.isStudentOnly) return `${permission.action} · faqat talaba`;
  return permission.action;
}
