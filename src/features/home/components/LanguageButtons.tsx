// Til tugmalari: manba tili, almashtirish (⇄) va maqsad tili. Har bir til juftligi = bitta lug'at.
import type {Dictionary, Language} from "../../words/types.ts";

interface Props {
  dictionaries: Dictionary[];
  languages: Language[];
  dictionary: Dictionary;
  onSelect: (dictionaryId: number) => void;
}

const pillClass = 'bp-out h-[46px] cursor-pointer rounded-full border-[1.5px] border-[#15151A] bg-transparent px-[22px] text-[15px] font-extrabold text-[#15151A]';

export default function LanguageButtons({dictionaries, languages, dictionary, onSelect}: Props) {
  const reverse = dictionaries.find((item) => item.sourceLanguageId === dictionary.targetLanguageId && item.targetLanguageId === dictionary.sourceLanguageId);

  function languageName(id: number) {
    const language = languages.find((item) => item.id === id);
    return language ? language.nativeTitle : '';
  }

  function selectNext(list: Dictionary[]) {
    const index = list.findIndex((item) => item.id === dictionary.id);
    onSelect(list[(index + 1) % list.length].id);
  }

  return <>
    <button type="button" className={pillClass} onClick={() => selectNext(dictionaries)}>{languageName(dictionary.sourceLanguageId)}</button>
    <button type="button" disabled={!reverse} onClick={() => reverse && onSelect(reverse.id)} aria-label="Tillarni almashtirish"
            className="bp-btn flex size-[46px] cursor-pointer items-center justify-center rounded-full border-0 bg-[#15151A] text-[#F4F1EA] disabled:cursor-not-allowed disabled:opacity-40">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"></path></svg>
    </button>
    <button type="button" className={pillClass}
            onClick={() => selectNext(dictionaries.filter((item) => item.sourceLanguageId === dictionary.sourceLanguageId))}>
      {languageName(dictionary.targetLanguageId)}
    </button>
  </>
}
