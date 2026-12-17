// "Yangi til" shakli: nomi, o'z tilidagi nomi, qisqa kod, yozuv yo'nalishi.
import {useState} from "react";
import {api} from "../../common/api.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import YesNoChips from "../ui/YesNoChips.tsx";

export default function LanguageForm({onCreated}: { onCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [nativeTitle, setNativeTitle] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [isRtl, setIsRtl] = useState(false);

  async function save() {
    if (!title.trim() || !nativeTitle.trim() || !shortCode.trim()) throw new Error("Nomi, o'z tilidagi nomi va kodni kiriting.");
    await api.post('/languages', {title: title.trim(), nativeTitle: nativeTitle.trim(), shortCode: shortCode.trim().toLowerCase(), isRtl});
    setTitle('');
    setNativeTitle('');
    setShortCode('');
    onCreated();
  }

  return <FormCard title="Yangi til" buttonText="Til qo'shish" okText="Til qo'shildi." onSubmit={save}>
    <Field id="language-title" label="Nomi (inglizcha)" value={title} onChange={setTitle} placeholder="German"/>
    <Field id="language-native" label="O'z tilidagi nomi" value={nativeTitle} onChange={setNativeTitle} placeholder="Deutsch"/>
    <Field id="language-code" label="Qisqa kod" value={shortCode} onChange={setShortCode} placeholder="de"/>
    <YesNoChips label="Yozuv yo'nalishi" yesText="O'ngdan chapga (RTL)" noText="Chapdan o'ngga (LTR)" value={isRtl} onChange={setIsRtl}/>
  </FormCard>
}
