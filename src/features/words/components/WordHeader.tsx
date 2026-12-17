// So'z sahifasining tepasi: orqaga havola, katta so'z, tinglash tugmasi va so'z turi tab'lari.
import {Link} from "react-router";
import type {WordFull} from "../types.ts";
import PlayButton from "./PlayButton.tsx";
import PartOfSpeechTabs from "./PartOfSpeechTabs.tsx";

export default function WordHeader({word}: { word: WordFull }) {
  const pronunciation = word.pronunciations[0];

  return <section className="mx-auto flex max-w-[1280px] flex-col gap-5 px-4 pt-10 pb-6 md:px-8">
    <Link to="/search" className="bp-l self-start text-[14.5px] font-bold text-[#4A4A52]">&larr; Qidiruv natijalariga qaytish</Link>
    <div className="flex flex-wrap items-end gap-x-10 gap-y-6">
      <h1 className="bp-up m-0 font-serif text-[88px] leading-[.85] font-normal tracking-[-0.03em] break-all md:text-[160px]">{word.value}</h1>
      <PlayButton text={word.value} audio={pronunciation ? pronunciation.audio : null} pronunciation={pronunciation ? pronunciation.value : ''}/>
    </div>
    <PartOfSpeechTabs word={word}/>
  </section>
}
