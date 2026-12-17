// Bitta ma'no kartasi: raqam, ma'no, tarjimalar, misollar, mavzu va xususiyat teglari.
import type {Meaning} from "../types.ts";

export default function MeaningCard({meaning, number}: { meaning: Meaning, number: number }) {
  const tags = [
    ...meaning.domains.map((item) => item.domain.title),
    ...meaning.properties.map((item) => item.property.value),
  ];

  return <div className="flex flex-col gap-4 rounded-[24px] bg-[#EBE7DB] p-5 md:p-7">
    <div className="flex items-baseline gap-4">
      <span className="font-serif text-[44px] leading-none text-[#D63B1F] italic">{number}</span>
      <span className="text-[18px] leading-[1.5] font-semibold md:text-[20px]">{meaning.value}</span>
    </div>
    <div className="flex flex-wrap gap-[10px]">
      {meaning.translations.map((translation, index) => (
        <span key={translation.id}
              className={`rounded-full px-4 py-2 text-[15px] font-extrabold ${index === 0 ? 'bg-[#15151A] text-[#F4F1EA]' : 'border-[1.5px] border-[#15151A]'}`}>
          {translation.value}
        </span>
      ))}
    </div>
    {meaning.examples.map((example) => (
      <div key={example.id} className="flex flex-col gap-1 rounded-[16px] border-l-4 border-[#D63B1F] bg-[#F4F1EA] px-5 py-4">
        <span className="text-[17px] font-bold">{example.value}</span>
        <span className="text-[15px] text-[#4A4A52]">{example.usage}</span>
      </div>
    ))}
    {tags.length > 0 && <span className="text-[13.5px] font-bold text-[#5C5C64]">{tags.join(' · ')}</span>}
  </div>
}
