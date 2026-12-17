// Bitta munosabat qoidasi qatori: "Ot → Ot  SINONIM" va o'chirish tugmasi.
import {useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {PartOfSpeech, RelationRule} from "../types.ts";
import {getRelationLabel} from "../relationTypes.ts";
import DeleteButton from "../ui/DeleteButton.tsx";
import Message from "../ui/Message.tsx";

export default function RelationRuleRow({rule, partsOfSpeech, onChanged}: { rule: RelationRule, partsOfSpeech: PartOfSpeech[], onChanged: () => void }) {
  const [errorText, setErrorText] = useState('');
  const getTitle = (id: number) => partsOfSpeech.find((item) => item.id === id)?.title || '?';

  async function remove() {
    try {
      await api.delete(`/relation-rules/${rule.id}`);
      onChanged();
    } catch (error) {
      setErrorText(getErrorText(error));
    }
  }

  return <div className="bp-row flex flex-wrap items-center gap-x-4 gap-y-[10px] border-b border-[rgba(21,21,26,.18)] px-3 py-4">
    <span className="text-[19px] font-extrabold">{getTitle(rule.sourcePartOfSpeechId)}</span>
    <span aria-hidden="true" className="text-[20px]">→</span>
    <span className="text-[19px] font-extrabold">{getTitle(rule.targetPartOfSpeechId)}</span>
    <span className="rounded-full border-[1.5px] border-[#15151A] bg-[#F0D98B] px-[14px] py-[6px] text-[13px] font-extrabold uppercase">{getRelationLabel(rule.relationType)}</span>
    <Message errorText={errorText}/>
    <span className="ml-auto"><DeleteButton onConfirm={remove}/></span>
  </div>
}
