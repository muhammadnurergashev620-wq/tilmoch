// Bog'lanadigan ma'noni tanlash: so'zni qidiradi (GET /words?search=), so'zni bosib uning ma'nolaridan birini tanlaydi.
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {ListResponse, Word} from "../types.ts";
import type {Meaning, WordFull} from "../wordTypes.ts";
import InlineForm from "../ui/InlineForm.tsx";
import Field from "../ui/Field.tsx";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";

export default function MeaningPicker({selectedId, onSelect}: { selectedId: number, onSelect: (id: number) => void }) {
  const [searchText, setSearchText] = useState('');
  const [words, setWords] = useState<Word[]>([]);
  const [meanings, setMeanings] = useState<Meaning[]>([]);

  async function search() {
    if (!searchText.trim()) throw new Error("Qidirish uchun so'z kiriting.");
    const response = await api.get<ListResponse<Word>>('/words', {params: {search: searchText.trim(), limit: 10}});
    if (response.data.data.length === 0) throw new Error("Bunday so'z topilmadi.");
    setWords(response.data.data);
    setMeanings([]);
  }

  async function openWord(wordId: number) {
    const response = await api.get<WordFull>(`/words/${wordId}/full`);
    setMeanings(response.data.meanings);
  }

  return <div className="flex flex-col gap-3">
    <InlineForm buttonText="Qidirish" onSubmit={search}>
      <Field id="relation-search" label="Bog'lanadigan so'z (qidiring)" value={searchText} onChange={setSearchText} placeholder="masalan: shore"/>
    </InlineForm>
    {words.length > 0 && <ChipRow label="So'zni tanlang">
      {words.map((word) => <Chip key={word.id} small isActive={false} onClick={() => openWord(word.id)}>{word.value}</Chip>)}
    </ChipRow>}
    {meanings.length > 0 && <ChipRow label="Ma'noni tanlang">
      {meanings.map((meaning) => <Chip key={meaning.id} small isActive={meaning.id === selectedId} onClick={() => onSelect(meaning.id)}>{meaning.shortValue || meaning.value}</Chip>)}
    </ChipRow>}
  </div>
}
