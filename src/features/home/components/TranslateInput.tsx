// Tarjima blokining chap qismi: so'z yoziladigan joy, tinglash, belgilar soni va "Tozalash".
import SpeakButton from "../../words/components/SpeakButton.tsx";

export default function TranslateInput({text, onChange, lang}: { text: string, onChange: (text: string) => void, lang: string }) {
  return <div className="flex min-h-[260px] min-w-0 flex-[1_1_420px] flex-col border-b-[1.5px] border-[#15151A] md:min-h-[300px] lg:border-r-[1.5px] lg:border-b-0">
    <textarea value={text} onChange={(event) => onChange(event.target.value)} placeholder="So'z yozing…" aria-label="Tarjima qilinadigan so'z"
              className="bp-in min-h-[200px] w-full flex-1 resize-none border-0 bg-transparent px-5 py-6 font-serif text-[26px] leading-[1.35] font-medium text-[#15151A] focus:shadow-none md:min-h-[240px] md:px-7 md:text-[30px]"></textarea>
    <div className="flex items-center justify-between px-[18px] py-3 text-[13.5px] font-semibold text-[#5C5C64]">
      <span className="flex items-center gap-[14px]">
        <SpeakButton text={text} lang={lang} isPill/>
        <span>{text.length} belgi</span>
      </span>
      <button type="button" onClick={() => onChange('')}
              className="bp-l cursor-pointer border-0 bg-transparent text-[13.5px] font-bold text-[#15151A] underline underline-offset-[3px]">Tozalash</button>
    </div>
  </div>
}
