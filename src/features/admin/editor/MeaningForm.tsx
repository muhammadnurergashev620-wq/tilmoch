// Ma'noni tahrirlash: izoh, qisqa nom, eslatma, CEFR darajasi (PATCH /meanings/:id) va o'chirish.
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {Meaning} from "../wordTypes.ts";
import FormCard from "../ui/FormCard.tsx";
import Field from "../ui/Field.tsx";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";
import DeleteMeaningButton from "./DeleteMeaningButton.tsx";

const CEFR_LEVELS = ['', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'];

export default function MeaningForm({meaning, onChanged}: { meaning: Meaning, onChanged: () => void }) {
  const [value, setValue] = useState(meaning.value);
  const [shortValue, setShortValue] = useState(meaning.shortValue || '');
  const [notes, setNotes] = useState(meaning.notes || '');
  const [cefrLevel, setCefrLevel] = useState(meaning.cefrLevel || '');

  async function save() {
    if (!value.trim()) throw new Error("Ma'no izohi bo'sh bo'lmasligi kerak.");
    await api.patch(`/meanings/${meaning.id}`, {value: value.trim(), shortValue: shortValue.trim() || null, notes: notes.trim() || null, cefrLevel: cefrLevel || null});
    onChanged();
  }

  return <FormCard title={`${meaning.position}-ma'no`} buttonText="Ma'noni saqlash" okText="Ma'no saqlandi." onSubmit={save}>
    <DeleteMeaningButton meaningId={meaning.id} onDeleted={onChanged}/>
    <Field id="meaning-value" label="Ma'no izohi (value)" value={value} onChange={setValue}/>
    <Field id="meaning-short" label="Qisqa nom (shortValue)" value={shortValue} onChange={setShortValue}/>
    <Field id="meaning-notes" label="Izoh (notes)" value={notes} onChange={setNotes}/>
    <ChipRow label="CEFR darajasi">
      {CEFR_LEVELS.map((level) => <Chip key={level} small isActive={level === cefrLevel} onClick={() => setCefrLevel(level)}>{level ? level.toUpperCase() : '—'}</Chip>)}
    </ChipRow>
  </FormCard>
}
