// "Tinglash" tugmasi: so'zda audio bo'lsa o'shani, bo'lmasa brauzer ovozini (speechSynthesis) ishlatadi.
import {useState} from "react";

interface Props {
  text: string;
  audio?: string | null;
  lang?: string;
  isPill?: boolean;
  size?: number;
}

export default function SpeakButton({text, audio, lang, isPill = false, size = 48}: Props) {
  const [isPlaying, setIsPlaying] = useState(false);

  function play() {
    setIsPlaying(true);
    if (audio) {
      const sound = new Audio(audio);
      sound.onended = () => setIsPlaying(false);
      sound.play();
      return;
    }
    const speech = new SpeechSynthesisUtterance(text);
    if (lang) speech.lang = lang;
    speech.onend = () => setIsPlaying(false);
    window.speechSynthesis.speak(speech);
  }

  const color = isPlaying ? 'border-[#D63B1F] bg-[#D63B1F] text-[#F4F1EA]' : 'border-[#15151A] bg-transparent text-[#15151A]';
  const shape = isPill ? 'h-[42px] gap-2 rounded-[12px] px-4 text-[14px] font-bold' : 'flex-none justify-center rounded-full';

  return <button type="button" onClick={play} disabled={!text.trim()} aria-label="Tinglash"
                 style={isPill ? undefined : {width: size, height: size}}
                 className={`flex cursor-pointer items-center border-[1.5px] disabled:opacity-50 ${shape} ${color}`}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H3v6h3l5 4V5z"></path>
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"></path>
    </svg>
    {isPill && <span>{isPlaying ? 'Eshitilmoqda...' : 'Tinglash'}</span>}
  </button>
}
