// "Yangi foydalanuvchi" shakli. SUPERADMIN tanlab bo'lmaydi; tug'ilgan sana backendda majburiy.
import {useState} from "react";
import {api} from "../../common/api.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import Hint from "../ui/Hint.tsx";
import YesNoChips from "../ui/YesNoChips.tsx";
import RoleChips from "./RoleChips.tsx";

export default function UserForm({onCreated}: { onCreated: () => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [isMale, setIsMale] = useState(true);
  const [role, setRole] = useState('STUDENT');

  async function save() {
    if (!username.trim() || !firstName.trim() || !lastName.trim() || !birthDate) throw new Error("Login, ism, familiya va tug'ilgan sanani kiriting.");
    if (password.length < 6 || password.length > 64) throw new Error('Parol 6 dan 64 gacha belgi bo\'lishi kerak.');
    await api.post('/users', {username: username.trim(), password, firstName: firstName.trim(), lastName: lastName.trim(), birthDate, gender: isMale ? 'male' : 'female', role});
    setUsername('');
    onCreated();
  }

  return <FormCard title="Yangi foydalanuvchi" buttonText="Yaratish" okText="Foydalanuvchi yaratildi." onSubmit={save}>
    <div className="flex flex-wrap gap-[14px]">
      <Field id="user-username" label="Login (username)" value={username} onChange={setUsername} placeholder="masalan: dilnoza"/>
      <Field id="user-password" type="password" label="Parol" value={password} onChange={setPassword} placeholder="kamida 6 belgi"/>
      <Field id="user-first" label="Ism" value={firstName} onChange={setFirstName}/>
      <Field id="user-last" label="Familiya" value={lastName} onChange={setLastName}/>
      <Field id="user-birth" type="date" label="Tug'ilgan sana" value={birthDate} onChange={setBirthDate}/>
    </div>
    <YesNoChips label="Jinsi" yesText="Erkak" noText="Ayol" value={isMale} onChange={setIsMale}/>
    <RoleChips role={role} onSelect={setRole}/>
    <Hint>SUPERADMIN yaratib bo'lmaydi: u faqat .env orqali avtomatik yaratiladi. Parol 6 dan 64 gacha belgi.</Hint>
  </FormCard>
}
