// Topilgan so'zlar ro'yxati, bo'sh holat va sahifalash.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {DictionariesResponse, Dictionary, Word} from "../../words/types.ts";
import {PAGE_SIZE} from "../searchWords.ts";
import SearchResultRow from "./SearchResultRow.tsx";
import EmptyState from "./EmptyState.tsx";
import Pagination from "./Pagination.tsx";

interface Props {
  words: Word[];
  total: number;
  page: number;
  onPageChange: (page: number) => void;
}

export default function ResultsList({words, total, page, onPageChange}: Props) {
  const [dictionaries, setDictionaries] = useState<Dictionary[]>([]);

  useEffect(() => {
    api.get<DictionariesResponse>('/dictionaries', {params: {limit: 100}}).then((response) => setDictionaries(response.data.data));
  }, []);

  function dictionaryTitle(id: number) {
    const dictionary = dictionaries.find((item) => item.id === id);
    return dictionary ? dictionary.title : '';
  }

  if (words.length === 0) {
    return <EmptyState title="Hech narsa topilmadi." text="Boshqa so'z yoki filtrni sinab ko'ring."/>
  }

  return <>
    <div className="border-t-[1.5px] border-[#15151A]">
      {words.map((word) => (
        <SearchResultRow key={word.id} word={word} dictionaryTitle={dictionaryTitle(word.dictionaryId)}/>
      ))}
    </div>
    <Pagination page={page} pageCount={Math.ceil(total / PAGE_SIZE)} onChange={onPageChange}/>
  </>
}
