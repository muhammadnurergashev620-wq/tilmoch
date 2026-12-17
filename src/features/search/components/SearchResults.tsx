// Qidiruv natijalarini backenddan oladi va yuklanish/xato/natija holatini ko'rsatadi.
import {useEffect, useState} from "react";
import {getErrorText} from "../../common/api.ts";
import type {Word} from "../../words/types.ts";
import {searchWords} from "../searchWords.ts";
import ResultsList from "./ResultsList.tsx";
import ErrorText from "../../auth/components/ErrorText.tsx";

interface Props {
  query: string;
  dictionaryId: number;
  partOfSpeechId: number;
  page: number;
  onTotalChange: (total: number) => void;
  onPageChange: (page: number) => void;
}

export default function SearchResults({query, dictionaryId, partOfSpeechId, page, onTotalChange, onPageChange}: Props) {
  const [words, setWords] = useState<Word[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    searchWords(query, dictionaryId, partOfSpeechId, page)
      .then((result) => {
        setWords(result.data);
        setTotal(result.total);
        setErrorText('');
        onTotalChange(result.total);
      })
      .catch((error) => setErrorText(getErrorText(error)))
      .finally(() => setIsLoading(false));
  }, [query, dictionaryId, partOfSpeechId, page, onTotalChange]);

  if (isLoading) return <p className="text-[16px] font-semibold text-[#5C5C64]">Yuklanmoqda...</p>;
  if (errorText) return <ErrorText text={errorText}/>;
  return <ResultsList words={words} total={total} page={page} onPageChange={onPageChange}/>
}
