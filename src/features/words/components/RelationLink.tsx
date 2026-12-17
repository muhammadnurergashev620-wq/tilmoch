// Sinonim yoki antonim havolasi: so'z nomini GET /words/:id dan oladi.
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {Word} from "../types.ts";

export default function RelationLink({wordId}: { wordId: number }) {
  const [word, setWord] = useState<Word | null>(null);

  useEffect(() => {
    api.get<Word>(`/words/${wordId}`).then((response) => setWord(response.data));
  }, [wordId]);

  return <Link to={`/words/${wordId}`}
               className="bp-out rounded-full border-[1.5px] border-[#15151A] px-4 py-[9px] text-[14.5px] font-bold text-[#15151A]">
    {word ? word.value : '...'}
  </Link>
}
