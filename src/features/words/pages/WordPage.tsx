// So'z sahifasi: GET /words/:id/full dan so'zning barcha ma'lumotini olib ko'rsatadi.
import {useEffect, useState} from "react";
import {useParams} from "react-router";
import {api, getErrorText} from "../../common/api.ts";
import type {WordFull} from "../types.ts";
import WordHeader from "../components/WordHeader.tsx";
import MeaningCard from "../components/MeaningCard.tsx";
import WordSidebar from "../components/WordSidebar.tsx";
import ErrorText from "../../auth/components/ErrorText.tsx";

export default function WordPage() {
  const {id} = useParams();
  const [word, setWord] = useState<WordFull | null>(null);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    api.get<WordFull>(`/words/${id}/full`)
      .then((response) => setWord(response.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [id]);

  if (errorText) return <main className="mx-auto max-w-[1280px] px-4 py-10 md:px-8"><ErrorText text={errorText}/></main>;
  if (!word) return <main className="mx-auto max-w-[1280px] px-4 py-10 text-[16px] font-semibold text-[#5C5C64] md:px-8">Yuklanmoqda...</main>;

  return <main>
    <WordHeader word={word}/>
    <section className="mx-auto flex max-w-[1280px] flex-wrap items-start gap-12 px-4 pt-4 pb-24 md:px-8">
      <div className="flex min-w-0 flex-[1_1_620px] flex-col gap-7">
        {word.meanings.map((meaning, index) => <MeaningCard key={meaning.id} meaning={meaning} number={index + 1}/>)}
        {word.meanings.length === 0 && <p className="text-[16px] text-[#4A4A52]">Bu so'zga hali ma'no qo'shilmagan.</p>}
      </div>
      <WordSidebar word={word}/>
    </section>
  </main>
}
