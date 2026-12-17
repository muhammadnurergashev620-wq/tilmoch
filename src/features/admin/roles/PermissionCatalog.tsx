// "Ruxsatlar katalogi": barcha ruxsatlar jadvali va yangi ruxsat shakli.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {ListResponse, Permission} from "../types.ts";
import Hint from "../ui/Hint.tsx";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import {deleteRequest} from "../deleteRequest.ts";
import PermissionRow from "./PermissionRow.tsx";
import PermissionForm from "./PermissionForm.tsx";

export default function PermissionCatalog() {
  const [permissions, setPermissions] = useState<Permission[] | null>(null);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    api.get<ListResponse<Permission>>('/permissions', {params: {limit: 100}})
      .then((response) => setPermissions(response.data.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [refreshCount]);

  const refresh = () => setRefreshCount(refreshCount + 1);
  if (!permissions) return errorText ? <Message errorText={errorText}/> : <Loading/>;

  return <div className="flex flex-col gap-[18px]">
    <Hint>Ruxsat = resurs + amal (masalan, words · create). Bu yerda qo'shimcha ruxsat qo'shish yoki ortiqchasini olib tashlash mumkin.</Hint>
    <div className="overflow-x-auto rounded-[20px] border-[1.5px] border-[#15151A] bg-[#FFFDF8]">
      <div className="flex min-w-[720px] border-b-[1.5px] border-[#15151A] bg-[#EBE7DB] text-[13px] font-extrabold tracking-[.06em]">
        <span className="flex-[1.2] px-5 py-[14px]">RESURS</span><span className="flex-1 px-3 py-[14px]">AMAL</span><span className="flex-[2] px-3 py-[14px]">TAVSIF</span><span className="flex-[1.2] px-3 py-[14px]">CHEKLOV</span><span className="flex-[0_0_220px]"></span>
      </div>
      {permissions.map((permission) => <PermissionRow key={permission.id} permission={permission} onRemove={() => deleteRequest(`/permissions/${permission.id}`, setErrorText, refresh)}/>)}
    </div>
    <Message errorText={errorText}/>
    <PermissionForm onCreated={refresh}/>
  </div>
}
