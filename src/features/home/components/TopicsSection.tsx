// "Mavzu bo'yicha" bo'limi: mavzular (/domains) va so'z turlari (/parts-of-speech) havolalari.
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {Domain, DomainsResponse, PartOfSpeech, PartsOfSpeechResponse} from "../../words/types.ts";
import SectionTitle from "./SectionTitle.tsx";
import DomainTiles from "./DomainTiles.tsx";

export default function TopicsSection() {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [partsOfSpeech, setPartsOfSpeech] = useState<PartOfSpeech[]>([]);

  useEffect(() => {
    api.get<DomainsResponse>('/domains', {params: {limit: 100}}).then((response) => setDomains(response.data.data));
    api.get<PartsOfSpeechResponse>('/parts-of-speech', {params: {limit: 100}}).then((response) => setPartsOfSpeech(response.data.data));
  }, []);

  return <section className="mx-auto flex max-w-[1280px] flex-col gap-7 px-4 pt-14 pb-6 md:px-8 md:pt-[72px]">
    <SectionTitle>Mavzu bo'yicha</SectionTitle>
    {domains.length === 0 ? <p className="m-0 text-[16px] text-[#4A4A52]">Mavzular hali qo'shilmagan.</p> : <DomainTiles domains={domains}/>}
    <div className="mt-[6px] flex flex-wrap items-center gap-[10px]">
      <span className="text-[14px] font-bold text-[#5C5C64]">So'z turi:</span>
      {partsOfSpeech.map((partOfSpeech) => (
        <Link key={partOfSpeech.id} to={`/search?pos=${partOfSpeech.id}`}
              className="bp-out flex h-[42px] items-center rounded-full border-[1.5px] border-[#15151A] px-[18px] text-[14.5px] font-bold text-[#15151A]">
          {partOfSpeech.title}
        </Link>
      ))}
    </div>
  </section>
}
