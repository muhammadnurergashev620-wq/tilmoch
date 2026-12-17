// Sahifalash: "Oldingi", sahifa raqamlari va "Keyingi" tugmalari.
interface Props {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}

export default function Pagination({page, pageCount, onChange}: Props) {
  if (pageCount <= 1) return null;

  const pages = [];
  for (let number = 1; number <= pageCount; number++) {
    pages.push(number);
  }
  const buttonClass = 'bp-out h-[44px] min-w-[44px] cursor-pointer rounded-full border-[1.5px] border-[#15151A] px-4 text-[14.5px] font-bold disabled:cursor-default disabled:opacity-40';

  return <div className="flex flex-wrap items-center justify-center gap-2 pt-8">
    <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)} className={`${buttonClass} bg-transparent text-[#15151A]`}>&larr; Oldingi</button>
    {pages.map((number) => (
      <button key={number} type="button" onClick={() => onChange(number)}
              className={`${buttonClass} ${number === page ? 'bg-[#15151A] text-[#F4F1EA]' : 'bg-transparent text-[#15151A]'}`}>
        {number}
      </button>
    ))}
    <button type="button" disabled={page === pageCount} onClick={() => onChange(page + 1)} className={`${buttonClass} bg-transparent text-[#15151A]`}>Keyingi &rarr;</button>
  </div>
}
