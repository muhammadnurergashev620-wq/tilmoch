// "So'z" bloki: so'zning yozilishi va turini saqlash (PATCH /words/:id), saytda ko'rish va o'chirish.
// Lug'atni o'zgartirib bo'lmaydi: backend PATCH da dictionaryId ni qabul qilmaydi.
import {useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {Dictionary} from "../types.ts";
import type {WordFull} from "../wordTypes.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";
import SourcePosChips from "../words/SourcePosChips.tsx";
import DeleteWordButton from "./DeleteWordButton.tsx";

export default function WordBlock({word, dictionary, onChanged}: { word: WordFull, dictionary: Dictionary, onChanged: () => void }) {
  const [value, setValue] = useState(word.value);
  const [partOfSpeechId, setPartOfSpeechId] = useState(word.partOfSpeechId);

  async function save() {
    if (!value.trim()) throw new Error("So'z bo'sh bo'lmasligi kerak.");
    await api.patch(`/words/${word.id}`, {value: value.trim(), partOfSpeechId});
    onChanged();
  }

  return <FormCard title="So'z" buttonText="Saqlash" okText="Saqlandi." onSubmit={save}>
    <div className="flex flex-wrap gap-[10px]">
      <Link to={`/words/${word.id}`} className="bp-out flex h-11 items-center rounded-[12px] border-[1.5px] border-[#15151A] px-5 text-[14.5px] font-extrabold text-[#15151A]">Saytda ko'rish →</Link>
      <DeleteWordButton wordId={word.id}/>
    </div>
    <div className="flex flex-wrap items-end gap-4">
      <Field id="word-value" label="So'z" value={value} onChange={setValue}/>
      <ChipRow label="Lug'at"><Chip isActive onClick={() => {}} disabled>{dictionary.title}</Chip></ChipRow>
    </div>
    <SourcePosChips languageId={dictionary.sourceLanguageId} selectedId={partOfSpeechId} onSelect={setPartOfSpeechId}/>
    <span className="text-[14px] font-semibold text-[#4A4A52]">ID #{word.id} · PATCH /words/{word.id}</span>
  </FormCard>
}

