// "Telefon raqamlar" bloki: raqamlar (× bilan o'chiriladi) va yangi raqam qo'shish (POST /phone-numbers).
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {UserDetailsData} from "../types.ts";
import {deleteRequest} from "../deleteRequest.ts";
import Card from "../ui/Card.tsx";
import Tag from "../ui/Tag.tsx";
import Message from "../ui/Message.tsx";
import InlineForm from "../ui/InlineForm.tsx";
import Field from "../ui/Field.tsx";

export default function PhonesBlock({user, isLocked, onChanged}: { user: UserDetailsData, isLocked: boolean, onChanged: () => void }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [errorText, setErrorText] = useState('');

  async function add() {
    if (isLocked) throw new Error("SUPERADMIN ni o'zgartirib bo'lmaydi.");
    if (!phoneNumber.trim()) throw new Error('Raqamni kiriting.');
    await api.post('/phone-numbers', {userId: user.id, phoneNumber: phoneNumber.trim()});
    setPhoneNumber('');
    onChanged();
  }

  return <Card title="Telefon raqamlar">
    <div className="flex flex-wrap gap-2">
      {user.phoneNumbers.length === 0 && <span className="text-[14px] font-semibold text-[#4A4A52]">Raqam yo'q.</span>}
      {user.phoneNumbers.map((phone) => <Tag key={phone.id} text={phone.phoneNumber} onRemove={() => deleteRequest(`/phone-numbers/${phone.id}`, setErrorText, onChanged)}/>)}
    </div>
    <Message errorText={errorText}/>
    {!isLocked && <InlineForm buttonText="Qo'shish" onSubmit={add}>
      <Field id="phone-number" label="Yangi raqam" value={phoneNumber} onChange={setPhoneNumber} placeholder="+998 90 123 45 67"/>
    </InlineForm>}
  </Card>
}
