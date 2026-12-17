// Tillar ro'yxati va "Yangi til" shakli.
import {useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Language} from "../types.ts";
import SectionTitle from "../ui/SectionTitle.tsx";
import Message from "../ui/Message.tsx";
import LanguageRow from "./LanguageRow.tsx";
import LanguageForm from "./LanguageForm.tsx";

export default function LanguageSection({languages, onChanged}: { languages: Language[], onChanged: () => void }) {
  const [errorText, setErrorText] = useState('');

  async function remove(language: Language) {
    try {
      await api.delete(`/languages/${language.id}`);
      setErrorText('');
      onChanged();
    } catch (error) {
      setErrorText(`«${language.title}»: ${getErrorText(error)}`);
    }
  }

  return <section className="flex min-w-0 flex-[1_1_440px] flex-col gap-[18px]">
    <SectionTitle text="Tillar"/>
    <div className="border-t-[1.5px] border-[#15151A]">
      {languages.map((language) => <LanguageRow key={language.id} language={language} onRemove={() => remove(language)}/>)}
    </div>
    <Message errorText={errorText}/>
    <LanguageForm onCreated={onChanged}/>
  </section>
}
