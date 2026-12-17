// "So'zlar" sahifasi: lug'at bo'yicha filtr, qidiruv (400 ms kutib), yangi so'z shakli va jadval.
// /admin/words/new manzilida shakl ochiq holda ko'rinadi.
import {useEffect, useState} from "react";
import {useSearchParams} from "react-router";
import {api} from "../../common/api.ts";
import type {Dictionary, ListResponse} from "../types.ts";
import PageTitle from "../ui/PageTitle.tsx";
import WordFilters from "../words/WordFilters.tsx";
import NewWordForm from "../words/NewWordForm.tsx";
import WordsTable from "../words/WordsTable.tsx";

export default function AdminWordsPage({isNew = false}: { isNew?: boolean }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const dictionaryId = Number(searchParams.get('dictionaryId')) || 0;
  const [dictionaries, setDictionaries] = useState<Dictionary[]>([]);
  const [searchText, setSearchText] = useState('');
  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(isNew);

  useEffect(() => {
    api.get<ListResponse<Dictionary>>('/dictionaries', {params: {limit: 100}}).then((response) => setDictionaries(response.data.data));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchText.trim()), 400);
    return () => clearTimeout(timer);
  }, [searchText]);

  const selectDictionary = (id: number) => setSearchParams(id ? {dictionaryId: String(id)} : {});

  return <>
    <PageTitle title="So'zlar" text="Lug'atdagi barcha so'zlar. Qidirish, yangi so'z qo'shish, tahrirlash va o'chirish."/>
    <WordFilters dictionaries={dictionaries} dictionaryId={dictionaryId} onSelect={selectDictionary} searchText={searchText}
                 onSearch={setSearchText} isFormOpen={isFormOpen} onToggleForm={() => setIsFormOpen(!isFormOpen)}/>
    {isFormOpen && <NewWordForm dictionaries={dictionaries} onClose={() => setIsFormOpen(false)}/>}
    <WordsTable key={`${dictionaryId}-${search}`} dictionaries={dictionaries} dictionaryId={dictionaryId} search={search}/>
  </>
}
