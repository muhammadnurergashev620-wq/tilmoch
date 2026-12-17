// Amal natijasi: xato bo'lsa qizil, muvaffaqiyat bo'lsa kulrang matn.
export default function Message({errorText, okText}: { errorText?: string, okText?: string }) {
  if (errorText) {
    return <span role="alert" className="text-[14px] font-bold text-[#B3321A]">{errorText}</span>;
  }
  if (okText) {
    return <span role="status" className="text-[14px] font-bold text-[#2E6B3A]">{okText}</span>;
  }
  return null;
}
