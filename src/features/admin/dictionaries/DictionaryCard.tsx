// Bitta lug'at kartasi: tillar juftligi, holati, so'z soni va amallar.
import {Link} from "react-router";
import {api, getErrorText} from "../../common/api.ts";
import type {Dictionary, Language} from "../types.ts";
import DeleteButton from "../ui/DeleteButton.tsx";
import ActiveToggle from "./ActiveToggle.tsx";

interface Props {
  dictionary: Dictionary;
  languages: Language[];
  onChanged: () => void;
  onError: (text: string) => void;
}

export default function DictionaryCard({dictionary, languages, onChanged, onError}: Props) {
  const source = languages.find((language) => language.id === dictionary.sourceLanguageId);
  const target = languages.find((language) => language.id === dictionary.targetLanguageId);
  const pair = `${source ? source.shortCode.toUpperCase() : '?'} → ${target ? target.shortCode.toUpperCase() : '?'}`;

  async function remove() {
    try {
      await api.delete(`/dictionaries/${dictionary.id}`);
      onError('');
      onChanged();
    } catch (error) {
      onError(`«${dictionary.title}»: ${getErrorText(error)}`);
    }
  }

  return <div className="flex flex-col gap-4 rounded-[22px] bg-[#EBE7DB] p-6">
    <div className="flex flex-wrap items-center justify-between gap-[10px]">
      <span className="text-[12.5px] font-extrabold tracking-[.06em] text-[#4A4A52]">{pair}</span>
      <span className={`rounded-full border-[1.5px] border-[#15151A] px-3 py-[5px] text-[12.5px] font-extrabold ${dictionary.isActive ? 'bg-[#15151A] text-[#F4F1EA]' : ''}`}>{dictionary.isActive ? 'Faol' : 'Nofaol'}</span>
    </div>
    <span className="font-serif text-[38px] leading-none">{dictionary.title}</span>
    <span className="text-[14px] leading-normal font-semibold text-[#4A4A52]">{dictionary.description || "Tavsif yo'q"}</span>
    <div className="flex flex-wrap items-center gap-[10px]">
      <span className="text-[15px] font-extrabold">{dictionary.wordCount} ta so'z</span>
      <ActiveToggle dictionary={dictionary} onChanged={onChanged} onError={onError}/>
      <Link to={`/admin/words?dictionaryId=${dictionary.id}`} className="bp-out flex h-9 items-center rounded-full border-[1.5px] border-[#15151A] px-[14px] text-[13px] font-bold text-[#15151A]">So'zlarni ko'rish</Link>
      <DeleteButton onConfirm={remove}/>
    </div>
  </div>
}
