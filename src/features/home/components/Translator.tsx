// Tarjima bloki: so'z yozilgach 400ms kutib lug'atdan qidiradi va natijani ko'rsatadi.
// Eski javob kech kelsa, u yangi so'z natijasini bosib ketmaydi (query solishtiriladi).
import {useEffect, useState} from "react";
import type {Dictionary, Language} from "../../words/types.ts";
import {findWord, type FindResult} from "../findWord.ts";
import LanguageButtons from "./LanguageButtons.tsx";
import QuickWords from "./QuickWords.tsx";
import TranslateInput from "./TranslateInput.tsx";
import TranslateResult from "./TranslateResult.tsx";
import ExampleBlock from "./ExampleBlock.tsx";

function getMessage(query: string, result: FindResult | null) {
  if (!query) return "Tarjima shu yerda ko'rinadi.";
  if (result === null || result.query !== query) return 'Qidirilmoqda...';
  return result.errorText || "Lug'atda topilmadi";
}

interface Props {
  dictionaries: Dictionary[];
  languages: Language[];
  dictionary: Dictionary;
  onSelectDictionary: (dictionaryId: number) => void;
}

export default function Translator({dictionaries, languages, dictionary, onSelectDictionary}: Props) {
  const [text, setText] = useState('');
  const [result, setResult] = useState<FindResult | null>(null);
  const query = text.trim();
  const source = languages.find((language) => language.id === dictionary.sourceLanguageId);
  const target = languages.find((language) => language.id === dictionary.targetLanguageId);

  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(() => findWord(dictionary.id, query).then(setResult), 400);
    return () => clearTimeout(timer);
  }, [query, dictionary.id]);

  const word = result !== null && result.query === query ? result.word : null;

  return <>
    <div className="bp-up overflow-hidden rounded-[28px] border-[1.5px] border-[#15151A] bg-[#FFFDF8] shadow-[0_24px_50px_rgba(21,21,26,.1)]">
      <div className="flex flex-wrap items-center gap-[10px] border-b-[1.5px] border-[#15151A] bg-[#F4F1EA] px-[18px] py-[14px]">
        <LanguageButtons dictionaries={dictionaries} languages={languages} dictionary={dictionary} onSelect={onSelectDictionary}/>
        <QuickWords dictionaryId={dictionary.id} onPick={setText}/>
      </div>
      <div className="flex flex-wrap">
        <TranslateInput text={text} onChange={setText} lang={source ? source.shortCode : ''}/>
        <TranslateResult word={word} message={getMessage(query, result)} lang={target ? target.shortCode : ''}/>
      </div>
    </div>
    <ExampleBlock word={word} languageName={source ? source.nativeTitle : ''}/>
  </>
}
