// "Yangi so'z" shakli: lug'at, so'z turi va so'z. Saqlangach so'z muharriri ochiladi.
import {useState} from "react";
import {useNavigate} from "react-router";
import {api} from "../../common/api.ts";
import type {Dictionary, Word} from "../types.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";
import Hint from "../ui/Hint.tsx";
import OutlineButton from "../ui/OutlineButton.tsx";
import SourcePosChips from "./SourcePosChips.tsx";

export default function NewWordForm({dictionaries, onClose}: { dictionaries: Dictionary[], onClose: () => void }) {
  const [dictionary, setDictionary] = useState<Dictionary | null>(null);
  const [partOfSpeechId, setPartOfSpeechId] = useState(0);
  const [value, setValue] = useState('');
  const navigate = useNavigate();

  async function save() {
    if (!dictionary || !partOfSpeechId) throw new Error("Lug'at va so'z turini tanlang.");
    if (!value.trim()) throw new Error("Avval so'zni kiriting.");
    const response = await api.post<Word>('/words', {dictionaryId: dictionary.id, partOfSpeechId, value: value.trim()});
    navigate(`/admin/words/${response.data.id}`);
  }

  return <FormCard title="Yangi so'z" buttonText="Saqlash" okText="Saqlandi." onSubmit={save}>
    <ChipRow label="LUG'AT">
      {dictionaries.map((item) => <Chip key={item.id} isActive={item.id === dictionary?.id} onClick={() => { setDictionary(item); setPartOfSpeechId(0); }}>{item.title}</Chip>)}
    </ChipRow>
    {dictionary && <SourcePosChips key={dictionary.id} languageId={dictionary.sourceLanguageId} selectedId={partOfSpeechId} onSelect={setPartOfSpeechId}/>}
    <Field id="new-word" label="So'z" value={value} onChange={setValue} placeholder="Masalan: summer"/>
    <Hint>Saqlangandan keyin so'z muharriri ochiladi: ma'no, tarjima va misollarni shu yerda qo'shasiz.</Hint>
    <div><OutlineButton type="button" onClick={onClose}>Bekor qilish</OutlineButton></div>
  </FormCard>
}
