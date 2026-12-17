// Yozuv maydoni: tepasida label, pastida input.
interface Props {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}

export default function Field({id, label, value, onChange, placeholder, type = 'text'}: Props) {
  return <div className="flex min-w-[min(200px,100%)] flex-1 flex-col gap-[7px]">
    <label htmlFor={id} className="text-[13px] font-bold">{label}</label>
    <input id={id} type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)}
           className="bp-in box-border h-12 w-full rounded-[12px] border-[1.5px] border-[rgba(21,21,26,.5)] bg-[#FFFDF8] px-[14px] text-[15.5px] font-medium text-[#15151A]"/>
  </div>
}
