// Bosh sahifa: tarjima bloki, yuguruvchi qator, ro'yxatlar, mavzular va yangi so'zlar.
import {useEffect, useState} from "react";
import type {Word} from "../../words/types.ts";
import {getNewestWords} from "../getNewestWords.ts";
import TranslateSection from "../components/TranslateSection.tsx";
import Marquee from "../components/Marquee.tsx";
import ContinueSection from "../components/ContinueSection.tsx";
import TopicsSection from "../components/TopicsSection.tsx";
import NewWordsSection from "../components/NewWordsSection.tsx";
import CtaBanner from "../components/CtaBanner.tsx";
import Footer from "../components/Footer.tsx";

export default function HomePage() {
  const [newestWords, setNewestWords] = useState<Word[]>([]);

  useEffect(() => {
    getNewestWords().then((words) => setNewestWords(words));
  }, []);

  return <main>
    <TranslateSection/>
    <Marquee words={newestWords}/>
    <ContinueSection/>
    <TopicsSection/>
    <NewWordsSection words={newestWords}/>
    <CtaBanner/>
    <Footer/>
  </main>
}
