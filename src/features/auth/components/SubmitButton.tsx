// Formani yuborish tugmasi (qora, hover'da qizil).
export default function SubmitButton({text, isLoading}: { text: string, isLoading: boolean }) {
  return <button type="submit" disabled={isLoading}
                 className="bp-btn flex h-[60px] sm:col-span-2 cursor-pointer items-center justify-between rounded-[16px] border-0 bg-[#15151A] px-6 text-[17px] font-bold text-[#F4F1EA] disabled:opacity-70">
    {isLoading ? 'Yuborilmoqda...' : text}
    <svg className="bp-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16M14 6l6 6-6 6"></path>
    </svg>
  </button>
}
