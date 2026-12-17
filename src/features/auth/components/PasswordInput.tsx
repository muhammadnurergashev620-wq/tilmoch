// Parol maydoni: ko'z tugmasi bilan parolni ko'rsatish yoki yashirish mumkin.
import {useState} from "react";

export default function PasswordInput({value, onChange}: { value: string, onChange: (value: string) => void }) {
  const [isVisible, setIsVisible] = useState(false);

  return <div className="flex flex-col gap-[7px] sm:col-span-2">
    <label htmlFor="password" className="text-[13px] font-bold">Parol</label>
    <div className="relative">
      <input id="password" type={isVisible ? 'text' : 'password'} value={value} placeholder="••••••••" required
             onChange={(event) => onChange(event.target.value)}
             className="bp-in h-[56px] w-full rounded-[14px] border-[1.5px] border-[rgba(21,21,26,.22)] bg-[#FFFDF8] pr-[56px] pl-[18px] text-[16px] font-medium text-[#15151A]"/>
      <button type="button" onClick={() => setIsVisible(!isVisible)}
              aria-label={isVisible ? 'Parolni yashirish' : "Parolni ko'rsatish"}
              className="absolute top-[6px] right-[6px] flex size-[44px] cursor-pointer items-center justify-center rounded-[10px] border-0 bg-transparent text-[#5C5C64]">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"></path>
          <circle cx="12" cy="12" r="3"></circle>
          {isVisible && <path d="M4 4l16 16"></path>}
        </svg>
      </button>
    </div>
  </div>
}
