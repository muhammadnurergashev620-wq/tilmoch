// Tanlangan foydalanuvchi: sarlavha, telefonlar, talaba/o'qituvchi profili, rollar va alohida ruxsatlar.
// SUPERADMIN bo'lsa hamma tugmalar o'chirilgan (backend baribir rad etadi).
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {AdminUser, UserDetailsData} from "../types.ts";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import UserHeader from "./UserHeader.tsx";
import PhonesBlock from "./PhonesBlock.tsx";
import StudentBlock from "./StudentBlock.tsx";
import TeacherBlock from "./TeacherBlock.tsx";
import UserRolesBlock from "./UserRolesBlock.tsx";
import UserPermissionsBlock from "./UserPermissionsBlock.tsx";

export default function UserDetails({user, onDeleted}: { user: AdminUser, onDeleted: () => void }) {
  const [details, setDetails] = useState<UserDetailsData | null>(null);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);
  const isLocked = user.role === 'SUPERADMIN';

  useEffect(() => {
    api.get<UserDetailsData>(`/users/${user.id}`)
      .then((response) => setDetails(response.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [user.id, refreshCount]);

  if (!details) return <section className="flex-[1_1_440px]">{errorText ? <Message errorText={errorText}/> : <Loading/>}</section>;
  const refresh = () => setRefreshCount(refreshCount + 1);

  return <section className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
    <UserHeader user={details} isLocked={isLocked} onDeleted={onDeleted}/>
    <PhonesBlock user={details} isLocked={isLocked} onChanged={refresh}/>
    {user.role === 'STUDENT' && <StudentBlock user={details} onChanged={refresh}/>}
    {user.role === 'TEACHER' && <TeacherBlock user={details} onChanged={refresh}/>}
    <UserRolesBlock userId={user.id} isLocked={isLocked}/>
    <UserPermissionsBlock userId={user.id} isLocked={isLocked}/>
  </section>
}
