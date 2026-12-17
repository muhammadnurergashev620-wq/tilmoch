// "Foydalanuvchilar" sahifasi (faqat ADMIN): rol bo'yicha filtr, ro'yxat, tanlangan foydalanuvchi va yangi foydalanuvchi shakli.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {AdminUser, ListResponse} from "../types.ts";
import PageTitle from "../ui/PageTitle.tsx";
import Message from "../ui/Message.tsx";
import UserFilters from "../users/UserFilters.tsx";
import UserForm from "../users/UserForm.tsx";
import UserList from "../users/UserList.tsx";
import UserDetails from "../users/UserDetails.tsx";

export default function AdminUsersPage() {
  const [role, setRole] = useState('');
  const [result, setResult] = useState<ListResponse<AdminUser> | null>(null);
  const [selectedId, setSelectedId] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    api.get<ListResponse<AdminUser>>('/users', {params: {role: role || undefined, limit: 100}})
      .then((response) => setResult(response.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [role, refreshCount]);

  const refresh = () => setRefreshCount(refreshCount + 1);
  const selected = result?.data.find((user) => user.id === selectedId) || result?.data[0];

  return <>
    <PageTitle title="Foydalanuvchilar" text="Hamma foydalanuvchilar, ularning rollari, telefon raqamlari va alohida ruxsatlari. Bu bo'lim faqat ADMIN uchun."/>
    <UserFilters role={role} onSelect={setRole} isFormOpen={isFormOpen} onToggleForm={() => setIsFormOpen(!isFormOpen)}/>
    {isFormOpen && <UserForm onCreated={refresh}/>}
    <Message errorText={errorText}/>
    <div className="flex flex-wrap items-start gap-6">
      <UserList result={result} selectedId={selected ? selected.id : 0} onSelect={setSelectedId}/>
      {selected && <UserDetails key={selected.id} user={selected} onDeleted={() => { setSelectedId(0); refresh(); }}/>}
    </div>
  </>
}
