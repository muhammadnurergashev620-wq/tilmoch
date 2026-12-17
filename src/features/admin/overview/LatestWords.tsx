// "Oxirgi qo'shilgan so'zlar": eng katta id li 5 ta so'z, bosilsa so'z muharriri ochiladi.
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {Dictionary, ListResponse, PartOfSpeech, Word} from "../types.ts";
import SectionTitle from "../ui/SectionTitle.tsx";
import Hint from "../ui/Hint.tsx";
import {getLatestWords} from "./getLatestWords.ts";

export default function LatestWords() {
  const [words, setWords] = useState<Word[]>([]);
  const [dictionaries, setDictionaries] = useState<Dictionary[]>([]);
  const [partsOfSpeech, setPartsOfSpeech] = useState<PartOfSpeech[]>([]);

  useEffect(() => {
    getLatestWords().then(setWords);
    api.get<ListResponse<Dictionary>>('/dictionaries', {params: {limit: 100}}).then((response) => setDictionaries(response.data.data));
    api.get<ListResponse<PartOfSpeech>>('/parts-of-speech', {params: {limit: 100}}).then((response) => setPartsOfSpeech(response.data.data));
  }, []);

  return <div className="flex flex-col gap-[14px]">
    <div className="flex flex-wrap items-end justify-between gap-[10px]">
      <SectionTitle text="Oxirgi qo'shilgan so'zlar"/>
      <Link to="/admin/words" className="bp-l text-[15px] font-extrabold text-[#15151A] underline underline-offset-4">Barcha so'zlar →</Link>
    </div>
    <div className="border-t-[1.5px] border-[#15151A]">
      {words.length === 0 && <div className="py-3"><Hint>Hali so'z yo'q.</Hint></div>}
      {words.map((word) => (
        <LatestWordRow key={word.id} word={word} dictionary={dictionaries.find((item) => item.id === word.dictionaryId)?.title || ''}
                       partOfSpeech={partsOfSpeech.find((item) => item.id === word.partOfSpeechId)?.title || ''}/>
      ))}
    </div>
  </div>
}

function LatestWordRow({word, dictionary, partOfSpeech}: { word: Word, dictionary: string, partOfSpeech: string }) {
  return <Link to={`/admin/words/${word.id}`} className="bp-row flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[rgba(21,21,26,.18)] px-3 py-4 text-[#15151A]">
    <span className="flex-[0_0_70px] text-[14px] font-bold text-[#4A4A52]">#{word.id}</span>
    <span className="flex-[1_1_200px] font-serif text-[32px] leading-none">{word.value}</span>
    <span className="flex-[0_0_120px] text-[14px] font-bold">{partOfSpeech}</span>
    <span className="flex-[1_1_160px] text-[14px] font-semibold text-[#4A4A52]">{dictionary}</span>
    <span className="text-[14.5px] font-extrabold">Tahrirlash →</span>
  </Link>
}
