// "Yangi qoida" shakli: boshlang'ich va maqsad so'z turi hamda munosabat turi.
import {useState} from "react";
import {api} from "../../common/api.ts";
import type {PartOfSpeech} from "../types.ts";
import {RELATION_TYPES} from "../relationTypes.ts";
import FormCard from "../ui/FormCard.tsx";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";
import PartOfSpeechChips from "./PartOfSpeechChips.tsx";

export default function RelationRuleForm({languageId, partsOfSpeech, onCreated}: { languageId: number, partsOfSpeech: PartOfSpeech[], onCreated: () => void }) {
  const [sourceId, setSourceId] = useState(0);
  const [targetId, setTargetId] = useState(0);
  const [relationType, setRelationType] = useState('synonym');

  async function save() {
    if (partsOfSpeech.length === 0) throw new Error("Avval so'z turlarini qo'shing.");
    if (!sourceId || !targetId) throw new Error("Ikkala so'z turini tanlang.");
    await api.post('/relation-rules', {languageId, sourcePartOfSpeechId: sourceId, targetPartOfSpeechId: targetId, relationType});
    onCreated();
  }

  return <FormCard title="Yangi qoida" buttonText="Qoida qo'shish" okText="Qoida qo'shildi." onSubmit={save}>
    <PartOfSpeechChips label="Boshlang'ich so'z turi" partsOfSpeech={partsOfSpeech} selectedId={sourceId} onSelect={setSourceId}/>
    <PartOfSpeechChips label="Maqsad so'z turi" partsOfSpeech={partsOfSpeech} selectedId={targetId} onSelect={setTargetId}/>
    <ChipRow label="Munosabat">
      {RELATION_TYPES.map((type) => <Chip key={type.value} isActive={type.value === relationType} onClick={() => setRelationType(type.value)}>{type.label} ({type.value})</Chip>)}
    </ChipRow>
  </FormCard>
}
