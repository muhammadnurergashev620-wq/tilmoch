// So'z turi tab'lari: shu lug'atda yozilishi bir xil bo'lgan boshqa so'zlar (masalan, ot va fe'l).
import {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import {api} from "../../common/api.ts";
import type {PartOfSpeech, PartsOfSpeechResponse, Word, WordsResponse} from "../types.ts";
import Chip from "../../search/components/Chip.tsx";

export default function PartOfSpeechTabs({word}: { word: Word }) {
  const [sameWords, setSameWords] = useState<Word[]>([]);
  const [partsOfSpeech, setPartsOfSpeech] = useState<PartOfSpeech[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const params = {dictionaryId: word.dictionaryId, search: word.value, limit: 100};
    api.get<WordsResponse>('/words', {params}).then((response) => {
      setSameWords(response.data.data.filter((item) => item.value.toLowerCase() === word.value.toLowerCase()));
    });
    api.get<PartsOfSpeechResponse>('/parts-of-speech', {params: {limit: 100}}).then((response) => setPartsOfSpeech(response.data.data));
  }, [word.dictionaryId, word.value]);

  function title(partOfSpeechId: number) {
    const partOfSpeech = partsOfSpeech.find((item) => item.id === partOfSpeechId);
    return partOfSpeech ? partOfSpeech.title : '';
  }

  return <div className="mt-2 flex flex-wrap gap-[10px]">
    {sameWords.map((item) => (
      <Chip key={item.id} isActive={item.id === word.id} onClick={() => navigate(`/words/${item.id}`)}>{title(item.partOfSpeechId)}</Chip>
    ))}
  </div>
}
