// Qidiruv sahifasi. Holat URL'da saqlanadi: ?q=&dictionaryId=&pos=&page=
import {useState} from "react";
import {useSearchParams} from "react-router";
import SearchHeader from "../components/SearchHeader.tsx";
import SearchBox from "../components/SearchBox.tsx";
import SearchFilters from "../components/SearchFilters.tsx";
import SearchResults from "../components/SearchResults.tsx";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [total, setTotal] = useState(0);
  const query = searchParams.get('q') || '';
  const dictionaryId = Number(searchParams.get('dictionaryId')) || 0;
  const partOfSpeechId = Number(searchParams.get('pos')) || 0;
  const page = Number(searchParams.get('page')) || 1;

  function updateUrl(newQuery: string, newDictionaryId: number, newPartOfSpeechId: number, newPage: number) {
    const params = new URLSearchParams();
    if (newQuery) params.set('q', newQuery);
    if (newDictionaryId) params.set('dictionaryId', String(newDictionaryId));
    if (newPartOfSpeechId) params.set('pos', String(newPartOfSpeechId));
    if (newPage > 1) params.set('page', String(newPage));
    setSearchParams(params);
  }

  return <main className="mx-auto flex max-w-[1280px] flex-col gap-7 px-4 pt-10 pb-24 md:px-8 md:pt-14">
    <SearchHeader/>
    <SearchBox query={query} total={total} onSearch={(text) => updateUrl(text, dictionaryId, partOfSpeechId, 1)}/>
    <SearchFilters dictionaryId={dictionaryId} partOfSpeechId={partOfSpeechId}
                   onChange={(newDictionaryId, newPartOfSpeechId) => updateUrl(query, newDictionaryId, newPartOfSpeechId, 1)}/>
    <section className="pt-3">
      <SearchResults query={query} dictionaryId={dictionaryId} partOfSpeechId={partOfSpeechId} page={page}
                     onTotalChange={setTotal} onPageChange={(newPage) => updateUrl(query, dictionaryId, partOfSpeechId, newPage)}/>
    </section>
  </main>
}
