// "Meni eslab qol" belgisi: belgilansa token localStorage ga, aks holda sessionStorage ga yoziladi.
export default function RememberCheckbox({checked, onChange}: { checked: boolean, onChange: (checked: boolean) => void }) {
  return <label className="flex cursor-pointer items-center gap-[10px] text-[14px] font-semibold">
    <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)}
           className="m-0 size-[19px] accent-[#15151A]"/>
    Meni eslab qol
  </label>
}
