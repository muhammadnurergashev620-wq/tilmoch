// Yangi munosabat: turini tanlash, so'z qidirib uning ma'nosini tanlash va "Bog'lash".
import {useState} from "react";
import {api} from "../../common/api.ts";
import {RELATION_TYPES} from "../relationTypes.ts";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";
import InlineForm from "../ui/InlineForm.tsx";
import MeaningPicker from "./MeaningPicker.tsx";

export default function RelationForm({meaningId, onCreated}: { meaningId: number, onCreated: () => void }) {
  const [relationType, setRelationType] = useState('synonym');
  const [targetMeaningId, setTargetMeaningId] = useState(0);

  async function save() {
    if (!targetMeaningId) throw new Error("Avval bog'lanadigan ma'noni tanlang.");
    await api.post('/meaning-relations', {sourceMeaningId: meaningId, targetMeaningId, relationType});
    setTargetMeaningId(0);
    onCreated();
  }

  return <>
    <ChipRow label="Munosabat turi">
      {RELATION_TYPES.map((type) => <Chip key={type.value} small isActive={type.value === relationType} onClick={() => setRelationType(type.value)}>{type.label}</Chip>)}
    </ChipRow>
    <MeaningPicker selectedId={targetMeaningId} onSelect={setTargetMeaningId}/>
    <InlineForm buttonText="Bog'lash" onSubmit={save}/>
  </>
}
