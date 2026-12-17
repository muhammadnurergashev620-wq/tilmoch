// So'zlar ro'yxati sahifasi. Tanlangan turkum va ro'yxat URL'da: ?categoryId=&listId=
import {useEffect, useState} from "react";
import {useSearchParams} from "react-router";
import {api, getErrorText} from "../../common/api.ts";
import type {CategoriesResponse, Category, WordList, WordListsResponse} from "../types.ts";
import ListsHeader from "../components/ListsHeader.tsx";
import ListColumn from "../components/ListColumn.tsx";
import SelectedList from "../components/SelectedList.tsx";
import ErrorText from "../../auth/components/ErrorText.tsx";

export default function ListsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = Number(searchParams.get('categoryId')) || 0;
  const listId = Number(searchParams.get('listId')) || 0;
  const [categories, setCategories] = useState<Category[]>([]);
  const [wordLists, setWordLists] = useState<WordList[]>([]);
  const [refreshCount, setRefreshCount] = useState(0);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    api.get<CategoriesResponse>('/word-list-categories', {params: {limit: 100}}).then((response) => setCategories(response.data.data));
    api.get<WordListsResponse>('/word-lists', {params: {limit: 100, categoryId: categoryId || undefined}})
      .then((response) => setWordLists(response.data.data))
      .catch((error) => setErrorText(getErrorText(error)));
  }, [categoryId, refreshCount]);

  const refresh = () => setRefreshCount(refreshCount + 1);
  const openCategory = (id: number) => setSearchParams(id ? {categoryId: String(id)} : {});
  const openList = (id: number) => setSearchParams(categoryId ? {categoryId: String(categoryId), listId: String(id)} : {listId: String(id)});
  const selectedList = wordLists.find((wordList) => wordList.id === listId) || wordLists[0];

  return <main className="mx-auto flex max-w-[1280px] flex-col gap-9 px-4 pt-10 pb-24 md:px-8 md:pt-14">
    <ListsHeader categories={categories} categoryId={categoryId} onSelect={openCategory} onChanged={refresh}/>
    <ErrorText text={errorText}/>
    <div className="flex flex-wrap items-start gap-10">
      <ListColumn wordLists={wordLists} categories={categories} selectedListId={selectedList ? selectedList.id : 0} refreshCount={refreshCount} onSelect={(id) => { openList(id); refresh(); }}/>
      {selectedList && <SelectedList wordList={selectedList} refreshCount={refreshCount} onChanged={refresh} onDeleted={() => { openCategory(categoryId); refresh(); }}/>}
    </div>
  </main>
}
