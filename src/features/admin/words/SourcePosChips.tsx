// Lug'atning manba tilidagi so'z turlarini yuklab, chip ko'rinishida tanlashga beradi.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {ListResponse, PartOfSpeech} from "../types.ts";
import Hint from "../ui/Hint.tsx";
import PartOfSpeechChips from "../structure/PartOfSpeechChips.tsx";

interface Props {
  languageId: number;
  selectedId: number;
  onSelect: (id: number) => void;
}

export default function SourcePosChips({languageId, selectedId, onSelect}: Props) {
  const [partsOfSpeech, setPartsOfSpeech] = useState<PartOfSpeech[] | null>(null);

  useEffect(() => {
    api.get<ListResponse<PartOfSpeech>>('/parts-of-speech', {params: {languageId, limit: 100}})
      .then((response) => setPartsOfSpeech(response.data.data));
  }, [languageId]);

  if (partsOfSpeech && partsOfSpeech.length === 0) {
    return <Hint>Bu tilda so'z turlari yo'q. Avval «Lug'at tuzilmasi» bo'limida qo'shing.</Hint>;
  }
  return <PartOfSpeechChips label="SO'Z TURI" partsOfSpeech={partsOfSpeech || []} selectedId={selectedId} onSelect={onSelect}/>;
}
