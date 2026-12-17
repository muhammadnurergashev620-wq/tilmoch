// Jinsni tanlash: "Erkak" yoki "Ayol".
const options = [
  {value: 'male', label: 'Erkak'},
  {value: 'female', label: 'Ayol'},
];

export default function GenderInput({value, onChange}: { value: string, onChange: (value: string) => void }) {
  return <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
    <span className="text-[13px] font-bold">Jinsi</span>
    <div className="flex h-[56px] gap-2">
      {options.map((option) => (
        <button key={option.value} type="button" onClick={() => onChange(option.value)}
                className={`flex-1 cursor-pointer rounded-[14px] border-[1.5px] text-[15px] font-bold ${value === option.value ? 'border-[#15151A] bg-[#15151A] text-[#F4F1EA]' : 'border-[rgba(21,21,26,.22)] bg-[#FFFDF8] text-[#15151A]'}`}>
          {option.label}
        </button>
      ))}
    </div>
  </div>
}
