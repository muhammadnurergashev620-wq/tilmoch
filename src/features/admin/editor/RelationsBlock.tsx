// "Ma'no munosabatlari" bloki: mavjud munosabatlar va yangi munosabat qo'shish.
import {useState} from "react";
import type {Meaning} from "../wordTypes.ts";
import {getRelationLabel} from "../relationTypes.ts";
import {deleteRequest} from "../deleteRequest.ts";
import Card from "../ui/Card.tsx";
import Hint from "../ui/Hint.tsx";
import Message from "../ui/Message.tsx";
import ItemRow from "./ItemRow.tsx";
import RelationForm from "./RelationForm.tsx";

export default function RelationsBlock({meaning, onChanged}: { meaning: Meaning, onChanged: () => void }) {
  const [errorText, setErrorText] = useState('');

  return <Card title="Ma'no munosabatlari">
    <Hint>Sinonim, antonim va boshqa bog'lanishlar. Ruxsat etilgan juftliklar «Lug'at tuzilmasi → Munosabat qoidalari» da belgilanadi.</Hint>
    <div className="border-t-[1.5px] border-[#15151A]">
      {meaning.outgoingRelations.map((relation) => (
        <ItemRow key={`${relation.targetMeaningId}-${relation.relationType}`} text={relation.targetMeaning.shortValue || relation.targetMeaning.value} note={getRelationLabel(relation.relationType)}
                 onRemove={() => deleteRequest(`/meaning-relations/${meaning.id}/${relation.targetMeaningId}/${relation.relationType}`, setErrorText, onChanged)}/>
      ))}
    </div>
    <Message errorText={errorText}/>
    <RelationForm meaningId={meaning.id} onCreated={onChanged}/>
  </Card>
}
