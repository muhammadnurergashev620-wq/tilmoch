// "Davom ettiring" bo'limi: foydalanuvchining birinchi 3 ta ro'yxati.
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {api} from "../../common/api.ts";
import type {CategoriesResponse, Category, WordList, WordListsResponse} from "../../lists/types.ts";
import {getMasteredWordIds} from "../../lists/getMasteredWordIds.ts";
import SectionTitle from "./SectionTitle.tsx";
import ContinueCard from "./ContinueCard.tsx";

export default function ContinueSection() {
  const [wordLists, setWordLists] = useState<WordList[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [masteredIds, setMasteredIds] = useState<number[]>([]);

  useEffect(() => {
    api.get<WordListsResponse>('/word-lists', {params: {limit: 3}}).then((response) => setWordLists(response.data.data));
    api.get<CategoriesResponse>('/word-list-categories', {params: {limit: 100}}).then((response) => setCategories(response.data.data));
    getMasteredWordIds().then((wordIds) => setMasteredIds(wordIds));
  }, []);

  function categoryTitle(id: number) {
    const category = categories.find((item) => item.id === id);
    return category ? category.title : '';
  }

  return <section className="mx-auto flex max-w-[1280px] flex-col gap-7 px-4 pt-16 pb-6 md:px-8 md:pt-20">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <SectionTitle>Davom ettiring</SectionTitle>
      <Link to="/lists" className="bp-l text-[15px] font-extrabold text-[#15151A] underline underline-offset-4">Barcha ro'yxatlar &rarr;</Link>
    </div>
    {wordLists.length === 0 && <p className="m-0 text-[16px] text-[#4A4A52]">Hali ro'yxatingiz yo'q.</p>}
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
      {wordLists.map((wordList) => (
        <ContinueCard key={wordList.id} wordList={wordList} categoryTitle={categoryTitle(wordList.categoryId)} masteredIds={masteredIds}/>
      ))}
    </div>
  </section>
}
