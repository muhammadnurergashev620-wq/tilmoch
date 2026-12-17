// Mavzular daraxtidagi bitta qator: ichki mavzular o'ngroqqa suriladi.
import type {Domain} from "../types.ts";
import type {DomainTreeRow} from "./sortDomainTree.ts";
import DeleteButton from "../ui/DeleteButton.tsx";

export default function DomainRow({row, domains, onRemove}: { row: DomainTreeRow, domains: Domain[], onRemove: () => Promise<void> }) {
  const parent = domains.find((domain) => domain.id === row.domain.parentId);
  const isTop = row.depth === 0;

  return <div className="bp-row flex flex-wrap items-center gap-x-4 gap-y-[10px] border-b border-[rgba(21,21,26,.18)] py-[14px] pr-3"
              style={{paddingLeft: 12 + row.depth * 40}}>
    <span className={isTop ? 'size-[10px] rounded-full bg-[#D63B1F]' : 'h-[2px] w-[14px] bg-[#15151A]'}></span>
    <span className={`flex-[1_1_200px] font-serif leading-none ${isTop ? 'text-[32px]' : 'text-[26px]'}`}>{row.domain.title}</span>
    <span className="text-[13px] font-bold text-[#4A4A52]">{parent ? `kichik mavzu · ${parent.title}` : 'asosiy mavzu'}</span>
    <DeleteButton onConfirm={onRemove}/>
  </div>
}
