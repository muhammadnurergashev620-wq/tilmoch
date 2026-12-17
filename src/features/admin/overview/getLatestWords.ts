// Oxirgi 5 ta so'z. Backend so'zlarni id bo'yicha o'sish tartibida beradi va yaratilgan sana yo'q,
// shuning uchun oxirgi ikki sahifani olib, eng katta id lilarni teskari tartibda qaytaramiz.
import {api} from "../../common/api.ts";
import type {ListResponse, Word} from "../types.ts";

export async function getLatestWords() {
  const first = await api.get<ListResponse<Word>>('/words', {params: {limit: 5}});
  const lastPage = Math.ceil(first.data.total / 5);
  if (lastPage <= 1) return first.data.data.reverse();

  const [previous, last] = await Promise.all([
    api.get<ListResponse<Word>>('/words', {params: {limit: 5, page: lastPage - 1}}),
    api.get<ListResponse<Word>>('/words', {params: {limit: 5, page: lastPage}}),
  ]);
  return [...previous.data.data, ...last.data.data].slice(-5).reverse();
}
