// So'z sahifasidagi katta qora "tinglash" tugmasi va talaffuz yozuvi.
import {useState} from "react";

interface Props {
  text: string;
  audio: string | null;
  pronunciation: string;
}

export default function PlayButton({text, audio, pronunciation}: Props) {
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
    speech.onend = () => setIsPlaying(false);
    window.speechSynthesis.speak(speech);
  }

  return <div className="flex items-center gap-[14px] pb-[10px]">
    <button type="button" onClick={play} aria-label="Talaffuzni tinglash"
            className="bp-btn flex size-[64px] cursor-pointer items-center justify-center rounded-full border-0 bg-[#15151A] text-[#F4F1EA]">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"></path></svg>
    </button>
    <div className="flex flex-col gap-[2px]">
      <span className="text-[22px] font-extrabold">{pronunciation}</span>
      <span className="text-[14px] font-semibold text-[#5C5C64]">{isPlaying ? 'Eshitilmoqda...' : 'Talaffuzni tinglash'}</span>
    </div>
  </div>
}
