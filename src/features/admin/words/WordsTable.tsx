// So'zlar jadvali: GET /words sahifalab yuklanadi, har qatorda tahrirlash va o'chirish.
import {useEffect, useState} from "react";
import {api, getErrorText} from "../../common/api.ts";
import type {Dictionary, ListResponse, PartOfSpeech, Word} from "../types.ts";
import Loading from "../ui/Loading.tsx";
import Message from "../ui/Message.tsx";
import EmptyBox from "../ui/EmptyBox.tsx";
import Pagination from "../../search/components/Pagination.tsx";
import WordRow from "./WordRow.tsx";

const LIMIT = 10;

export default function WordsTable({dictionaries, dictionaryId, search}: { dictionaries: Dictionary[], dictionaryId: number, search: string }) {
  const [result, setResult] = useState<ListResponse<Word> | null>(null);
  const [partsOfSpeech, setPartsOfSpeech] = useState<PartOfSpeech[]>([]);
  const [page, setPage] = useState(1);
  const [errorText, setErrorText] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    api.get<ListResponse<PartOfSpeech>>('/parts-of-speech', {params: {limit: 100}}).then((response) => setPartsOfSpeech(response.data.data));
    api.get<ListResponse<Word>>('/words', {params: {page, limit: LIMIT, dictionaryId: dictionaryId || undefined, search: search || undefined}})
      .then((response) => setResult(response.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [page, dictionaryId, search, refreshCount]);

  if (!result) return errorText ? <Message errorText={errorText}/> : <Loading/>;
  const pageCount = Math.max(1, Math.ceil(result.total / LIMIT));

  return <div className="flex flex-col gap-3">
    <div className="flex flex-wrap justify-between gap-2">
      <span className="text-[15px] font-extrabold">Jami: {result.total} ta so'z</span>
      <span className="text-[14px] font-semibold text-[#4A4A52]">Sahifa {page} / {pageCount} · limit={LIMIT}</span>
    </div>
    <WordsTableBody words={result.data} dictionaries={dictionaries} partsOfSpeech={partsOfSpeech} onChanged={() => setRefreshCount(refreshCount + 1)}/>
    {result.total === 0 && <EmptyBox title="Hech narsa topilmadi." text="Boshqa so'z yoki lug'atni sinab ko'ring."/>}
    <Pagination page={page} pageCount={pageCount} onChange={setPage}/>
  </div>
}

interface BodyProps {
  words: Word[];
  dictionaries: Dictionary[];
  partsOfSpeech: PartOfSpeech[];
  onChanged: () => void;
}

function WordsTableBody({words, dictionaries, partsOfSpeech, onChanged}: BodyProps) {
  return <div className="border-t-[1.5px] border-[#15151A]">
    <div className="hidden gap-5 border-b border-[rgba(21,21,26,.18)] px-3 py-3 text-[12.5px] font-extrabold tracking-[.06em] text-[#4A4A52] md:flex">
      <span className="flex-[0_0_64px]">ID</span><span className="flex-[1_1_180px]">SO'Z</span><span className="flex-[0_0_120px]">SO'Z TURI</span>
      <span className="flex-[1_1_160px]">LUG'AT</span><span className="flex-[0_0_250px]">AMALLAR</span>
    </div>
    {words.map((word) => (
      <WordRow key={word.id} word={word} onChanged={onChanged}
               dictionaryTitle={dictionaries.find((item) => item.id === word.dictionaryId)?.title || ''}
               partOfSpeechTitle={partsOfSpeech.find((item) => item.id === word.partOfSpeechId)?.title || ''}/>
    ))}
  </div>
}
