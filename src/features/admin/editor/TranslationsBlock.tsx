// "Tarjimalar" bloki: ma'noning tarjimalari va yangi tarjima qo'shish (POST /translations).
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {Meaning} from "../wordTypes.ts";
import {deleteRequest} from "../deleteRequest.ts";
import Card from "../ui/Card.tsx";
import Hint from "../ui/Hint.tsx";
import Message from "../ui/Message.tsx";
import InlineForm from "../ui/InlineForm.tsx";
import Field from "../ui/Field.tsx";
import ItemRow from "./ItemRow.tsx";

export default function TranslationsBlock({meaning, onChanged}: { meaning: Meaning, onChanged: () => void }) {
  const [value, setValue] = useState('');
  const [notes, setNotes] = useState('');
  const [errorText, setErrorText] = useState('');

  async function add() {
    if (!value.trim()) throw new Error('Tarjimani kiriting.');
    await api.post('/translations', {meaningId: meaning.id, value: value.trim(), notes: notes.trim() || undefined});
    setValue('');
    setNotes('');
    onChanged();
  }

  return <Card title="Tarjimalar">
    <Hint>Tarjima lug'atning maqsad tilida yoziladi. wordId va dictionaryId ni server o'zi qo'yadi.</Hint>
    <div className="border-t-[1.5px] border-[#15151A]">
      {meaning.translations.map((item) => <ItemRow key={item.id} text={item.value} note={item.notes || 'izohsiz'} onRemove={() => deleteRequest(`/translations/${item.id}`, setErrorText, onChanged)}/>)}
    </div>
    <Message errorText={errorText}/>
    <InlineForm buttonText="Qo'shish" onSubmit={add}>
      <Field id="translation-value" label="Tarjima" value={value} onChange={setValue} placeholder="masalan: bank"/>
      <Field id="translation-notes" label="Izoh (ixtiyoriy)" value={notes} onChange={setNotes}/>
    </InlineForm>
  </Card>
}
