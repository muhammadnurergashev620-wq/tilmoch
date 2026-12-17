// Chap paneldagi tebranib turadigan bezak kartochkalar (maketdagi statik bezak, ma'lumot emas).
const cards = [
  {word: 'kitob', text: 'book · книга', color: '#F0D98B', rotate: '-4deg', delay: '0s'},
  {word: 'daryo', text: 'river · река', color: '#AFC8E6', rotate: '3deg', delay: '0.5s'},
  {word: "do'st", text: 'friend · друг', color: '#F2B8A8', rotate: '-2deg', delay: '1s'},
  {word: 'bilim', text: 'knowledge', color: '#BFD1B8', rotate: '4deg', delay: '1.4s'},
];

export default function DecorCards() {
  return <div className="hidden flex-wrap items-end gap-4 pb-[6px] sm:flex" aria-hidden="true">
    {cards.map((card) => (
      <div key={card.word}
           className="bp-bob flex min-w-[150px] flex-none flex-col gap-[6px] rounded-[18px] border-[1.5px] border-[rgba(244,241,234,.3)] px-[22px] py-5 text-[#15151A]"
           style={{background: card.color, rotate: card.rotate, animationDelay: card.delay}}>
        <span className="font-serif text-[40px] leading-none">{card.word}</span>
        <span className="text-[15px] font-bold">{card.text}</span>
      </div>
    ))}
  </div>
}
