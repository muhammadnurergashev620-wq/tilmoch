// "Sinonimlar" yoki "Antonimlar" bloki. Bog'langan so'z bo'lmasa blok ko'rinmaydi.
import type {WordFull} from "../types.ts";
import RelationLink from "./RelationLink.tsx";

export default function RelationsBlock({word, type, title}: { word: WordFull, type: string, title: string }) {
  const wordIds: number[] = [];
  for (const meaning of word.meanings) {
    for (const relation of meaning.outgoingRelations) {
      const wordId = relation.targetMeaning.wordId;
      if (relation.relationType === type && !wordIds.includes(wordId)) {
        wordIds.push(wordId);
      }
    }
  }

  if (wordIds.length === 0) return null;

  return <div className="flex flex-col gap-[14px]">
    <h3 className="m-0 font-serif text-[32px] leading-none font-normal">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {wordIds.map((wordId) => <RelationLink key={wordId} wordId={wordId}/>)}
    </div>
  </div>
}
