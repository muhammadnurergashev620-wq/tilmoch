// "Lug'at tuzilmasi" sahifasi: til va bo'limni tanlab, o'sha til uchun ma'lumotlarni boshqarish.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Language, ListResponse} from "../types.ts";
import PageTitle from "../ui/PageTitle.tsx";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import Chip from "../ui/Chip.tsx";
import LanguageChips from "../dictionaries/LanguageChips.tsx";
import StructureTab from "../structure/StructureTab.tsx";

const TABS = ["So'z turlari", 'Xususiyatlar', 'Mavzular', 'Talaffuz toifalari', 'Munosabat qoidalari'];

export default function AdminStructurePage() {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [languageId, setLanguageId] = useState(0);
  const [tab, setTab] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    api.get<ListResponse<Language>>('/languages', {params: {limit: 100}})
      .then((response) => {
        setLanguages(response.data.data);
        if (response.data.data.length > 0) setLanguageId(response.data.data[0].id);
      })
      .catch((error) => setErrorText(getErrorText(error)))
      .finally(() => setIsLoading(false));
  }, []);

  return <>
    <PageTitle title="Lug'at tuzilmasi" text="So'z turlari, xususiyatlar, mavzular, talaffuz toifalari va munosabat qoidalari. Hammasi til bo'yicha alohida."/>
    {isLoading ? <Loading/> : <Message errorText={errorText}/>}
    <div className="flex flex-col gap-[14px]">
      <LanguageChips label="TIL" languages={languages} selectedId={languageId} onSelect={setLanguageId}/>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[13px] font-bold text-[#4A4A52]">BO'LIM</span>
        {TABS.map((title, index) => <Chip key={title} small isActive={tab === index} onClick={() => setTab(index)}>{title}</Chip>)}
      </div>
    </div>
    {languageId > 0 && <StructureTab key={`${languageId}-${tab}`} tab={tab} languageId={languageId}/>}
  </>
}
