// "SO'Z TURI" filtri: tanlangan lug'at tilidagi so'z turlarini ko'rsatadi.
import {useEffect, useState} from "react";
import {api} from "../../common/api.ts";
import type {PartOfSpeech, PartsOfSpeechResponse} from "../../words/types.ts";
import FilterRow from "./FilterRow.tsx";
import Chip from "./Chip.tsx";

interface Props {
  languageId: number;
  selectedId: number;
  onSelect: (id: number) => void;
}

export default function PartOfSpeechFilter({languageId, selectedId, onSelect}: Props) {
  const [partsOfSpeech, setPartsOfSpeech] = useState<PartOfSpeech[]>([]);

  useEffect(() => {
    const params = {limit: 100, languageId: languageId || undefined};
    api.get<PartsOfSpeechResponse>('/parts-of-speech', {params})
      .then((response) => setPartsOfSpeech(response.data.data));
  }, [languageId]);

  return <FilterRow label="SO'Z TURI">
    <Chip isActive={selectedId === 0} onClick={() => onSelect(0)}>Barchasi</Chip>
    {partsOfSpeech.map((partOfSpeech) => (
      <Chip key={partOfSpeech.id} isActive={selectedId === partOfSpeech.id} onClick={() => onSelect(partOfSpeech.id)}>
        {partOfSpeech.title}
      </Chip>
    ))}
  </FilterRow>
}
