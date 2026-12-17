// Foydalanuvchi kartasining tepasi: ismi, logini, jinsi, tug'ilgan sanasi va o'chirish (ikki bosqichli tasdiq).
import {useState} from "react";
import type {UserDetailsData} from "../types.ts";
import {deleteRequest} from "../deleteRequest.ts";
import DeleteButton from "../ui/DeleteButton.tsx";
import Message from "../ui/Message.tsx";
import Hint from "../ui/Hint.tsx";

export default function UserHeader({user, isLocked, onDeleted}: { user: UserDetailsData, isLocked: boolean, onDeleted: () => void }) {
  const [errorText, setErrorText] = useState('');
  const gender = user.gender === 'male' ? 'erkak' : 'ayol';

  return <div className="flex flex-col gap-4 rounded-[22px] bg-[#EBE7DB] p-6">
    <div className="flex flex-wrap items-start justify-between gap-[10px]">
      <div className="flex flex-col gap-1">
        <span className="font-serif text-[40px] leading-none">{user.firstName} {user.lastName}</span>
        <span className="text-[14px] font-bold text-[#4A4A52]">@{user.username} · {gender} · tug'ilgan sana: {user.birthDate.slice(0, 10)}</span>
      </div>
      <DeleteButton disabled={isLocked} label="Foydalanuvchini o'chirish" question="Foydalanuvchi butunlay o'chadi. Rostdan ham?"
                    onConfirm={() => deleteRequest(`/users/${user.id}`, setErrorText, onDeleted)}/>
    </div>
    {isLocked && <Hint>SUPERADMIN ni o'chirib yoki o'zgartirib bo'lmaydi.</Hint>}
    <Message errorText={errorText}/>
  </div>
}
