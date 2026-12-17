// "Rollar" bo'limi: chapda rollar ro'yxati va yangi rol shakli, o'ngda tanlangan rolning ruxsatlari.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {ListResponse, Permission, Role} from "../types.ts";
import SectionTitle from "../ui/SectionTitle.tsx";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import Hint from "../ui/Hint.tsx";
import RoleButton from "./RoleButton.tsx";
import RoleForm from "./RoleForm.tsx";
import RolePermissions from "./RolePermissions.tsx";

export default function RolesTab() {
  const [roles, setRoles] = useState<Role[] | null>(null);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [selectedId, setSelectedId] = useState(0);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    api.get<ListResponse<Permission>>('/permissions', {params: {limit: 100}}).then((response) => setPermissions(response.data.data));
    api.get<ListResponse<Role>>('/roles', {params: {limit: 100}})
      .then((response) => setRoles(response.data.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [refreshCount]);

  if (!roles) return errorText ? <Message errorText={errorText}/> : <Loading/>;
  const refresh = () => setRefreshCount(refreshCount + 1);
  const selected = roles.find((role) => role.id === selectedId) || roles[0];

  return <div className="flex flex-wrap items-start gap-6">
    <section className="flex w-full flex-col gap-3 md:w-[320px] md:flex-[0_0_320px]">
      <SectionTitle text="Rollar"/>
      {roles.length === 0 && <Hint>Hali rol yo'q.</Hint>}
      {roles.map((role) => <RoleButton key={role.id} role={role} isActive={role.id === selected?.id} refreshCount={refreshCount} onClick={() => setSelectedId(role.id)}/>)}
      <RoleForm onCreated={refresh}/>
    </section>
    {selected && <RolePermissions key={selected.id} role={selected} permissions={permissions} onChanged={refresh}/>}
  </div>
}
