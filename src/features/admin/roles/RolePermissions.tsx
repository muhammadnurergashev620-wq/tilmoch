// Tanlangan rol: sarlavha, o'chirish va resurs bo'yicha guruhlangan ruxsatlar (PUT/DELETE /roles/:id/permissions/:permissionId).
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {Permission, Role} from "../types.ts";
import SectionTitle from "../ui/SectionTitle.tsx";
import Hint from "../ui/Hint.tsx";
import DeleteRoleButton from "./DeleteRoleButton.tsx";
import PermissionGroup from "./PermissionGroup.tsx";

export default function RolePermissions({role, permissions, onChanged}: { role: Role, permissions: Permission[], onChanged: () => void }) {
  const [linkedIds, setLinkedIds] = useState<number[]>([]);
  const resources = [...new Set(permissions.map((permission) => permission.resource))];

  useEffect(() => {
    api.get<{ permissionId: number }[]>(`/roles/${role.id}/permissions`).then((response) => setLinkedIds(response.data.map((link) => link.permissionId)));
  }, [role.id]);

  function handleToggled(permissionId: number) {
    setLinkedIds(linkedIds.includes(permissionId) ? linkedIds.filter((id) => id !== permissionId) : [...linkedIds, permissionId]);
    onChanged();
  }

  return <section className="flex min-w-0 flex-[1_1_520px] flex-col gap-4">
    <div className="flex flex-wrap items-end justify-between gap-[10px]">
      <div className="flex flex-col gap-1"><SectionTitle text={role.title}/><Hint>{role.description || "Tavsif yo'q"}</Hint></div>
      <DeleteRoleButton role={role} onDeleted={onChanged}/>
    </div>
    {permissions.length === 0 && <Hint>Ruxsatlar katalogi bo'sh. «Ruxsatlar katalogi» bo'limida qo'shing.</Hint>}
    {resources.map((resource) => (
      <PermissionGroup key={resource} roleId={role.id} resource={resource} linkedIds={linkedIds} onToggled={handleToggled}
                       permissions={permissions.filter((permission) => permission.resource === resource)}/>
    ))}
  </section>
}
