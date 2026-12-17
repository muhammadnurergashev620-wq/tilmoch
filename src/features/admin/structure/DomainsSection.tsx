// Mavzular bo'limi: daraxt ko'rinishidagi ro'yxat va "Yangi mavzu" shakli.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Domain, ListResponse} from "../types.ts";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import Hint from "../ui/Hint.tsx";
import EmptyLanguage from "../ui/EmptyLanguage.tsx";
import {deleteRequest} from "../deleteRequest.ts";
import DomainRow from "./DomainRow.tsx";
import DomainForm from "./DomainForm.tsx";
import {sortDomainTree} from "./sortDomainTree.ts";

export default function DomainsSection({languageId}: { languageId: number }) {
  const [domains, setDomains] = useState<Domain[] | null>(null);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    api.get<ListResponse<Domain>>('/domains', {params: {languageId, limit: 100}})
      .then((response) => setDomains(response.data.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [languageId, refreshCount]);

  const refresh = () => setRefreshCount(refreshCount + 1);
  const remove = (domain: Domain) => deleteRequest(`/domains/${domain.id}`, setErrorText, refresh);

  if (!domains) return errorText ? <Message errorText={errorText}/> : <Loading/>;
  return <div className="flex flex-col gap-[18px]">
    <Hint>Mavzular daraxt ko'rinishida: asosiy mavzu ichida kichik mavzular bo'lishi mumkin. Ma'noga mavzu biriktiriladi.</Hint>
    {domains.length === 0 && <EmptyLanguage/>}
    <div className={domains.length > 0 ? 'border-t-[1.5px] border-[#15151A]' : ''}>
      {sortDomainTree(domains).map((row) => <DomainRow key={row.domain.id} row={row} domains={domains} onRemove={() => remove(row.domain)}/>)}
    </div>
    <Message errorText={errorText}/>
    <DomainForm languageId={languageId} domains={domains} onCreated={refresh}/>
  </div>
}
