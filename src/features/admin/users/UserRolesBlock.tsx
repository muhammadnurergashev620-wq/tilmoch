// "Rollar" bloki: GET /roles ro'yxatidan foydalanuvchiga rol biriktirish yoki olib tashlash.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {ListResponse, Role} from "../types.ts";
import Card from "../ui/Card.tsx";
import Chip from "../ui/Chip.tsx";
import Hint from "../ui/Hint.tsx";
import Message from "../ui/Message.tsx";

export default function UserRolesBlock({userId, isLocked}: { userId: number, isLocked: boolean }) {
  const [roles, setRoles] = useState<Role[]>([]);
  const [roleIds, setRoleIds] = useState<number[]>([]);
  const [busyId, setBusyId] = useState(0);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    api.get<ListResponse<Role>>('/roles', {params: {limit: 100}}).then((response) => setRoles(response.data.data));
    api.get<{ roleId: number }[]>(`/users/${userId}/roles`).then((response) => setRoleIds(response.data.map((link) => link.roleId)));
  }, [userId]);

  async function toggle(roleId: number) {
    const hasRole = roleIds.includes(roleId);
    setBusyId(roleId);
    try {
      await api.request({method: hasRole ? 'delete' : 'put', url: `/users/${userId}/roles/${roleId}`});
      setRoleIds(hasRole ? roleIds.filter((id) => id !== roleId) : [...roleIds, roleId]);
    } catch (error) {
      setErrorText(getErrorText(error));
    }
    setBusyId(0);
  }

  return <Card title="Rollar">
    <Hint>{roles.length === 0 ? "Rollar yo'q. «Rollar va ruxsatlar» bo'limida qo'shing." : "Foydalanuvchiga rol biriktirish uning ruxsatlarini o'zgartiradi."}</Hint>
    <div className="flex flex-wrap gap-2">{roles.map((role) => <Chip key={role.id} isActive={roleIds.includes(role.id)} disabled={isLocked || busyId === role.id} onClick={() => toggle(role.id)}>{role.title}</Chip>)}</div>
    <Message errorText={errorText}/>
  </Card>
}
