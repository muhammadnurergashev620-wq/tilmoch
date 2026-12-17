// Yangi talaffuz shakli: toifa (til bo'yicha), yozilishi va audio manzili.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {ListResponse, PronunciationCategory} from "../types.ts";
import InlineForm from "../ui/InlineForm.tsx";
import Field from "../ui/Field.tsx";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";

export default function PronunciationForm({wordId, languageId, onCreated}: { wordId: number, languageId: number, onCreated: () => void }) {
  const [categories, setCategories] = useState<PronunciationCategory[]>([]);
  const [categoryId, setCategoryId] = useState(0);
  const [value, setValue] = useState('');
  const [audio, setAudio] = useState('');

  useEffect(() => {
    api.get<ListResponse<PronunciationCategory>>('/pronunciation-categories', {params: {languageId, limit: 100}})
      .then((response) => setCategories(response.data.data));
  }, [languageId]);

  async function save() {
    if (!categoryId || !value.trim()) throw new Error("Toifani tanlang va yozilishini kiriting.");
    await api.post('/pronunciations', {wordId, categoryId, value: value.trim(), audio: audio.trim() || undefined});
    setValue('');
    setAudio('');
    onCreated();
  }

  return <InlineForm buttonText="Talaffuz qo'shish" onSubmit={save}>
    <div className="w-full"><ChipRow label="Talaffuz toifasi">
      {categories.map((item) => <Chip key={item.id} isActive={item.id === categoryId} onClick={() => setCategoryId(item.id)}>{item.title}</Chip>)}
    </ChipRow></div>
    <Field id="pron-value" label="Yozilishi" value={value} onChange={setValue} placeholder="/ˈbæŋk/"/>
    <Field id="pron-audio" label="Audio manzili" value={audio} onChange={setAudio} placeholder="bank-uk.mp3"/>
  </InlineForm>
}
