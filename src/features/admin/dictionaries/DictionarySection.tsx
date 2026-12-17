// Lug'atlar ro'yxati va "Yangi lug'at" shakli.
import {useState} from "react";
import type {Dictionary, Language} from "../types.ts";
import SectionTitle from "../ui/SectionTitle.tsx";
import Message from "../ui/Message.tsx";
import Hint from "../ui/Hint.tsx";
import DictionaryCard from "./DictionaryCard.tsx";
import DictionaryForm from "./DictionaryForm.tsx";

interface Props {
  dictionaries: Dictionary[];
  languages: Language[];
  onChanged: () => void;
}

export default function DictionarySection({dictionaries, languages, onChanged}: Props) {
  const [errorText, setErrorText] = useState('');

  return <section className="flex min-w-0 flex-[1_1_520px] flex-col gap-[18px]">
    <SectionTitle text="Lug'atlar"/>
    {dictionaries.length === 0 && <Hint>Hali lug'at yo'q. Quyidagi shakldan birinchisini yarating.</Hint>}
    <div className="flex flex-col gap-[14px]">
      {dictionaries.map((dictionary) => (
        <DictionaryCard key={dictionary.id} dictionary={dictionary} languages={languages} onChanged={onChanged} onError={setErrorText}/>
      ))}
    </div>
    <Message errorText={errorText}/>
    <DictionaryForm languages={languages} onCreated={onChanged}/>
  </section>
}
