// Munosabat qoidalari bo'limi: qaysi so'z turi qaysi so'z turi bilan qanday bog'lana oladi.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {ListResponse, PartOfSpeech, RelationRule} from "../types.ts";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import Hint from "../ui/Hint.tsx";
import EmptyLanguage from "../ui/EmptyLanguage.tsx";
import RelationRuleRow from "./RelationRuleRow.tsx";
import RelationRuleForm from "./RelationRuleForm.tsx";

export default function RelationRulesSection({languageId}: { languageId: number }) {
  const [rules, setRules] = useState<RelationRule[] | null>(null);
  const [partsOfSpeech, setPartsOfSpeech] = useState<PartOfSpeech[]>([]);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    const params = {languageId, limit: 100};
    api.get<ListResponse<PartOfSpeech>>('/parts-of-speech', {params}).then((response) => setPartsOfSpeech(response.data.data));
    api.get<ListResponse<RelationRule>>('/relation-rules', {params})
      .then((response) => setRules(response.data.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [languageId, refreshCount]);

  const refresh = () => setRefreshCount(refreshCount + 1);
  if (!rules) return errorText ? <Message errorText={errorText}/> : <Loading/>;

  return <div className="flex flex-col gap-[18px]">
    <Hint>Qaysi so'z turi qaysi so'z turi bilan qanday munosabatda bo'la oladi. Misol: Ot → Ot (sinonim) mumkin, Ot → Fe'l (sinonim) mumkin emas.</Hint>
    {rules.length === 0 && <EmptyLanguage/>}
    <div className={rules.length > 0 ? 'border-t-[1.5px] border-[#15151A]' : ''}>
      {rules.map((rule) => <RelationRuleRow key={rule.id} rule={rule} partsOfSpeech={partsOfSpeech} onChanged={refresh}/>)}
    </div>
    <RelationRuleForm languageId={languageId} partsOfSpeech={partsOfSpeech} onCreated={refresh}/>
  </div>
}
