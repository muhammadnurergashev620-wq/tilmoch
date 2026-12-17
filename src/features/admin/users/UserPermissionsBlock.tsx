// "Alohida ruxsatlar" bloki: har ruxsat uchun «Rolga qarab» (DELETE), «Ruxsat» yoki «Taqiq» (PUT { isAllowed }).
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {ListResponse, Permission} from "../types.ts";
import Card from "../ui/Card.tsx";
import Hint from "../ui/Hint.tsx";
import Message from "../ui/Message.tsx";
import PermissionOverrideRow from "./PermissionOverrideRow.tsx";

interface Override {
  permissionId: number;
  isAllowed: boolean;
}

export default function UserPermissionsBlock({userId, isLocked}: { userId: number, isLocked: boolean }) {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [overrides, setOverrides] = useState<Override[]>([]);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    api.get<ListResponse<Permission>>('/permissions', {params: {limit: 100}}).then((response) => setPermissions(response.data.data));
    api.get<Override[]>(`/users/${userId}/permissions`).then((response) => setOverrides(response.data));
  }, [userId, refreshCount]);

  async function choose(permissionId: number, isAllowed: boolean | null) {
    try {
      await api.request({method: isAllowed === null ? 'delete' : 'put', url: `/users/${userId}/permissions/${permissionId}`, data: {isAllowed}});
      setRefreshCount(refreshCount + 1);
    } catch (error) {
      setErrorText(getErrorText(error));
    }
  }

  return <Card title="Alohida ruxsatlar">
    <Hint>{permissions.length === 0 ? "Ruxsatlar katalogi bo'sh." : "Rol ruxsatidan ustun turadi: «Ruxsat», «Taqiq» yoki «Rolga qarab» (bekor qilish)."}</Hint>
    <div className="border-t-[1.5px] border-[#15151A]">
      {permissions.map((permission) => <PermissionOverrideRow key={permission.id} permission={permission} isLocked={isLocked} value={getValue(overrides, permission.id)} onChoose={(value) => choose(permission.id, value)}/>)}
    </div>
    <Message errorText={errorText}/>
  </Card>
}

// Foydalanuvchida shu ruxsat uchun alohida qiymat bo'lsa uni, bo'lmasa null qaytaradi.
function getValue(overrides: Override[], permissionId: number) {
  const override = overrides.find((item) => item.permissionId === permissionId);
  return override ? override.isAllowed : null;
}
