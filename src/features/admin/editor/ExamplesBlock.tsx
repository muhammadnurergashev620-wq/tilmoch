// "Misollar" bloki: misol gaplar va qo'llanish uslubi (POST /examples { meaningId, value, usage }).
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {Meaning} from "../wordTypes.ts";
import {deleteRequest} from "../deleteRequest.ts";
import Card from "../ui/Card.tsx";
import Message from "../ui/Message.tsx";
import InlineForm from "../ui/InlineForm.tsx";
import Field from "../ui/Field.tsx";
import ItemRow from "./ItemRow.tsx";

export default function ExamplesBlock({meaning, onChanged}: { meaning: Meaning, onChanged: () => void }) {
  const [value, setValue] = useState('');
  const [usage, setUsage] = useState('');
  const [errorText, setErrorText] = useState('');

  async function add() {
    if (!value.trim() || !usage.trim()) throw new Error("Misol va qo'llanishini kiriting.");
    await api.post('/examples', {meaningId: meaning.id, value: value.trim(), usage: usage.trim()});
    setValue('');
    setUsage('');
    onChanged();
  }

  return <Card title="Misollar">
    <div className="border-t-[1.5px] border-[#15151A]">
      {meaning.examples.map((item) => <ItemRow key={item.id} text={item.value} note={`Qo'llanishi: ${item.usage}`} onRemove={() => deleteRequest(`/examples/${item.id}`, setErrorText, onChanged)}/>)}
    </div>
    <Message errorText={errorText}/>
    <InlineForm buttonText="Qo'shish" onSubmit={add}>
      <Field id="example-value" label="Misol" value={value} onChange={setValue} placeholder="I need to go to the bank."/>
      <Field id="example-usage" label="Qo'llanishi (usage)" value={usage} onChange={setUsage} placeholder="Neutral"/>
    </InlineForm>
  </Card>
}
