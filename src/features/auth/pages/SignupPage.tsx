// Ro'yxatdan o'tish sahifasi: yangi hisob yaratadi va darhol tizimga kiritadi.
import {useState, type FormEvent} from "react";
import {useNavigate} from "react-router";
import {api, getErrorText, saveToken} from "../../common/api.ts";
import type {TokenResponse} from "../../common/contexts/AuthContext.ts";
import AuthLayout from "../components/AuthLayout.tsx";
import TextInput from "../components/TextInput.tsx";
import PasswordInput from "../components/PasswordInput.tsx";
import GenderInput from "../components/GenderInput.tsx";
import SubmitButton from "../components/SubmitButton.tsx";
import ErrorText from "../components/ErrorText.tsx";

export default function SignupPage() {
  const [username, setUsername] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState('male');
  const [birthDate, setBirthDate] = useState('');
  const [password, setPassword] = useState('');
  const [errorText, setErrorText] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    api.post<TokenResponse>('/auth/signup', {username, firstName, lastName, gender, birthDate, password})
      .then((response) => { saveToken(response.data.accessToken, true); navigate('/'); })
      .catch((error) => setErrorText(getErrorText(error)));
  }

  return <AuthLayout title="Xush kelibsiz." text="Hisob yarating va so'zlarni o'rganishni boshlang." linkQuestion="Hisobingiz bormi?" linkText="Kirish" linkTo="/login">
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
      <TextInput id="username" label="Foydalanuvchi nomi" value={username} onChange={setUsername} isWide/>
      <TextInput id="firstName" label="Ism" value={firstName} onChange={setFirstName}/>
      <TextInput id="lastName" label="Familiya" value={lastName} onChange={setLastName}/>
      <TextInput id="birthDate" label="Tug'ilgan sana" type="date" value={birthDate} onChange={setBirthDate}/>
      <GenderInput value={gender} onChange={setGender}/>
      <PasswordInput value={password} onChange={setPassword}/>
      <ErrorText text={errorText}/>
      <SubmitButton text="Ro'yxatdan o'tish" isLoading={false}/>
    </form>
  </AuthLayout>
}
