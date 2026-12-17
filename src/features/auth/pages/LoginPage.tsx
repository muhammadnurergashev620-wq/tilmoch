// Kirish sahifasi: foydalanuvchi nomi va parol bilan tizimga kirish.
// Boshlang'ich qiymatlar .env dagi VITE_LOGIN va VITE_PASSWORD dan olinadi (faqat lokal rivojlantirish uchun).
import {useState, type FormEvent} from "react";
import {useNavigate} from "react-router";
import {api, getErrorText, saveToken} from "../../common/api.ts";
import type {TokenResponse} from "../../common/contexts/AuthContext.ts";
import AuthLayout from "../components/AuthLayout.tsx";
import TextInput from "../components/TextInput.tsx";
import PasswordInput from "../components/PasswordInput.tsx";
import RememberCheckbox from "../components/RememberCheckbox.tsx";
import SubmitButton from "../components/SubmitButton.tsx";
import ErrorText from "../components/ErrorText.tsx";

export default function LoginPage() {
  const [username, setUsername] = useState(import.meta.env.VITE_LOGIN || '');
  const [password, setPassword] = useState(import.meta.env.VITE_PASSWORD || '');
  const [remember, setRemember] = useState(true);
  const [errorText, setErrorText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setIsLoading(true);
    api.post<TokenResponse>('/auth/signin', {username, password})
      .then((response) => { saveToken(response.data.accessToken, remember); navigate('/'); })
      .catch((error) => { setErrorText(getErrorText(error)); setIsLoading(false); });
  }

  return <AuthLayout title="Qaytganingiz bilan." text="Hisobingizga kiring va o'rganishni davom ettiring."
                     linkQuestion="Hisobingiz yo'qmi?" linkText="Ro'yxatdan o'tish" linkTo="/signup">
    <form onSubmit={handleSubmit} className="flex flex-col gap-[22px]">
      <TextInput id="username" label="Foydalanuvchi nomi" value={username} onChange={setUsername}/>
      <PasswordInput value={password} onChange={setPassword}/>
      <RememberCheckbox checked={remember} onChange={setRemember}/>
      <ErrorText text={errorText}/>
      <SubmitButton text="Kirish" isLoading={isLoading}/>
    </form>
  </AuthLayout>
}
