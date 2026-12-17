// Xato matnini qizil quti ichida ko'rsatadi.
export default function ErrorText({text}: { text: string }) {
  if (!text) return null;
  return <p className="m-0 sm:col-span-2 rounded-[14px] border-[1.5px] border-[#D63B1F] bg-[#FBE3DC] px-[18px] py-[14px] text-[14.5px] font-semibold text-[#8A2412]">
    {text}
  </p>
}
