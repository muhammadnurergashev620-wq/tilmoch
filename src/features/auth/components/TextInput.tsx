// Yorliqli oddiy matn maydoni (forma uchun).
interface Props {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  isWide?: boolean;
}

export default function TextInput({id, label, value, onChange, type = 'text', placeholder, required = true, isWide = false}: Props) {
  return <div className={`flex min-w-0 flex-1 flex-col gap-[7px] ${isWide ? 'sm:col-span-2' : ''}`}>
    <label htmlFor={id} className="text-[13px] font-bold">{label}</label>
    <input id={id} type={type} value={value} placeholder={placeholder} required={required}
           onChange={(event) => onChange(event.target.value)}
           className="bp-in h-[56px] w-full rounded-[14px] border-[1.5px] border-[rgba(21,21,26,.22)] bg-[#FFFDF8] px-[18px] text-[16px] font-medium text-[#15151A]"/>
  </div>
}
