// "So'z birikmalari" bloki: birikmalar (× bilan o'chiriladi) va yangi birikma qo'shish.
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {Meaning} from "../wordTypes.ts";
import {deleteRequest} from "../deleteRequest.ts";
import Card from "../ui/Card.tsx";
import Message from "../ui/Message.tsx";
import InlineForm from "../ui/InlineForm.tsx";
import Field from "../ui/Field.tsx";
import Tag from "../ui/Tag.tsx";

export default function CollocationsBlock({meaning, onChanged}: { meaning: Meaning, onChanged: () => void }) {
  const [value, setValue] = useState('');
  const [errorText, setErrorText] = useState('');

  async function add() {
    if (!value.trim()) throw new Error('Birikmani kiriting.');
    await api.post('/collocations', {meaningId: meaning.id, value: value.trim()});
    setValue('');
    onChanged();
  }

  return <Card title="So'z birikmalari">
    <div className="flex flex-wrap gap-2">
      {meaning.collocations.map((item) => <Tag key={item.id} text={item.value} onRemove={() => deleteRequest(`/collocations/${item.id}`, setErrorText, onChanged)}/>)}
    </div>
    <Message errorText={errorText}/>
    <InlineForm buttonText="Qo'shish" onSubmit={add}>
      <Field id="collocation-value" label="Yangi birikma" value={value} onChange={setValue} placeholder="bank account"/>
    </InlineForm>
  </Card>
}
