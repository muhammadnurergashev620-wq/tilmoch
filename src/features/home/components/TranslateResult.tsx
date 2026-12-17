// Tarjima blokining o'ng (sariq) qismi: asosiy tarjima, boshqa variantlar va tugmalar.
import {Link} from "react-router";
import type {WordFull} from "../../words/types.ts";
import SpeakButton from "../../words/components/SpeakButton.tsx";
import SaveToList from "../../lists/components/SaveToList.tsx";
import CopyButton from "./CopyButton.tsx";

export default function TranslateResult({word, message, lang}: { word: WordFull | null, message: string, lang: string }) {
  const translations = word ? word.meanings.flatMap((meaning) => meaning.translations.map((item) => item.value)) : [];
  const mainTranslation = translations[0] || '';

  return <div className="flex min-h-[260px] min-w-0 flex-[1_1_420px] flex-col bg-[#F0D98B] md:min-h-[300px]">
    <div className="flex-1 px-5 py-6 font-serif text-[26px] leading-[1.35] break-words md:px-7 md:text-[30px]">{mainTranslation || message}</div>
    {translations.length > 1 && <div className="flex flex-wrap items-center gap-2 px-5 pb-[14px] md:px-7">
      <span className="text-[13px] font-extrabold">Boshqa variantlar:</span>
      {translations.slice(1).map((translation) => (
        <span key={translation} className="rounded-full border-[1.5px] border-[#15151A] bg-[#F4F1EA] px-[14px] py-[6px] text-[14px] font-bold">{translation}</span>
      ))}
    </div>}
    <div className="flex flex-wrap items-center gap-[10px] border-t-[1.5px] border-[#15151A] px-[18px] py-3">
      <SpeakButton text={mainTranslation} lang={lang} isPill/>
      <CopyButton text={mainTranslation}/>
      {word && <SaveToList key={word.id} wordId={word.id} buttonText="Ro'yxatga saqlash"/>}
      {word && <Link to={`/words/${word.id}`} className="bp-l ml-auto text-[14px] font-extrabold text-[#15151A] underline underline-offset-[3px]">So'z sahifasi &rarr;</Link>}
    </div>
  </div>
}
