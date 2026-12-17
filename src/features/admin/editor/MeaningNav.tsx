// Ma'nolar ro'yxati (chap ustun) va yangi ma'no qo'shish shakli.
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {Meaning, WordFull} from "../wordTypes.ts";
import SectionTitle from "../ui/SectionTitle.tsx";
import InlineForm from "../ui/InlineForm.tsx";
import Field from "../ui/Field.tsx";

interface Props {
  word: WordFull;
  selectedId: number;
  onSelect: (id: number) => void;
  onChanged: () => void;
}

export default function MeaningNav({word, selectedId, onSelect, onChanged}: Props) {
  const [value, setValue] = useState('');

  async function add() {
    if (!value.trim()) throw new Error("Ma'no izohini kiriting.");
    const response = await api.post<Meaning>('/meanings', {wordId: word.id, value: value.trim(), position: word.meanings.length + 1});
    setValue('');
    onSelect(response.data.id);
    onChanged();
  }

  return <div className="flex w-full flex-col gap-3 md:w-[260px] md:flex-[0_0_260px]">
    <SectionTitle text="Ma'nolar"/>
    {word.meanings.map((meaning, index) => <MeaningNavButton key={meaning.id} meaning={meaning} number={index + 1} isActive={meaning.id === selectedId} onClick={() => onSelect(meaning.id)}/>)}
    <InlineForm buttonText="+ Ma'no qo'shish" onSubmit={add}>
      <Field id="new-meaning" label="Yangi ma'no izohi" value={value} onChange={setValue}/>
    </InlineForm>
  </div>
}

function MeaningNavButton({meaning, number, isActive, onClick}: { meaning: Meaning, number: number, isActive: boolean, onClick: () => void }) {
  return <button type="button" onClick={onClick} aria-pressed={isActive}
                 className={`bp-chip flex w-full cursor-pointer items-center gap-[14px] rounded-[18px] border-[1.5px] border-[#15151A] px-[18px] py-[14px] text-left ${isActive ? 'bg-[#15151A] text-[#F4F1EA]' : 'bg-transparent text-[#15151A]'}`}>
    <span className="font-serif text-[30px] leading-none italic">{number}</span>
    <span className="flex min-w-0 flex-col gap-[2px]">
      <span className="truncate text-[15px] font-extrabold">{meaning.shortValue || meaning.value}</span>
      <span className="text-[12.5px] font-semibold opacity-80">{meaning.translations.length} ta tarjima · {meaning.cefrLevel ? meaning.cefrLevel.toUpperCase() : "daraja yo'q"}</span>
    </span>
  </button>
}
