// Eng oxirgi qo'shilgan so'zlar. Backendda tartiblash yo'q (id bo'yicha o'sib boradi),
// shuning uchun avval jami sonini olamiz, keyin oxirgi sahifani olib teskari aylantiramiz.
import {api} from "../common/api.ts";
import type {WordsResponse} from "../words/types.ts";

const COUNT = 12;

export async function getNewestWords() {
  const first = await api.get<WordsResponse>('/words', {params: {page: 1, limit: 1}});
  const total = first.data.total;
  if (total === 0) return [];

  const lastPage = Math.ceil(total / COUNT);
  const last = await api.get<WordsResponse>('/words', {params: {page: lastPage, limit: COUNT}});
  let words = last.data.data;
  if (lastPage > 1) {
    const previous = await api.get<WordsResponse>('/words', {params: {page: lastPage - 1, limit: COUNT}});
    words = [...previous.data.data, ...words];
  }
  return words.reverse().slice(0, COUNT);
}
