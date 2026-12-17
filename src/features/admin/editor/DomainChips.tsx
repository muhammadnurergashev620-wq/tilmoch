// Ma'noga mavzu biriktirish chiplari (PUT/DELETE /meanings/:id/domains/:domainId).
import {useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Domain} from "../types.ts";
import type {Meaning} from "../wordTypes.ts";
import Chip from "../ui/Chip.tsx";
import ChipRow from "../ui/ChipRow.tsx";
import Message from "../ui/Message.tsx";

export default function DomainChips({domains, meaning, onChanged}: { domains: Domain[], meaning: Meaning, onChanged: () => void }) {
  const [isBusy, setIsBusy] = useState(false);
  const [errorText, setErrorText] = useState('');
  const selectedIds = meaning.domains.map((link) => link.domainId);

  async function toggle(domainId: number) {
    setIsBusy(true);
    try {
      await api.request({method: selectedIds.includes(domainId) ? 'delete' : 'put', url: `/meanings/${meaning.id}/domains/${domainId}`});
      onChanged();
    } catch (error) {
      setErrorText(getErrorText(error));
    }
    setIsBusy(false);
  }

  return <ChipRow label="Mavzular">
    {domains.map((domain) => <Chip key={domain.id} small isActive={selectedIds.includes(domain.id)} disabled={isBusy} onClick={() => toggle(domain.id)}>{domain.title}</Chip>)}
    <Message errorText={errorText}/>
  </ChipRow>
}
