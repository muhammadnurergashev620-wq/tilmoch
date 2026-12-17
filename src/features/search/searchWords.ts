// Qidiruv so'rovi: so'zlarni backenddan sahifalab oladi.
// So'z turi filtri backendda yo'q, shuning uchun u shu yerda (birinchi 100 ta natija ichida) qilinadi.
import {api} from "../common/api.ts";
import type {WordsResponse} from "../words/types.ts";

export const PAGE_SIZE = 10;

export async function searchWords(query: string, dictionaryId: number, partOfSpeechId: number, page: number) {
  const params = {search: query || undefined, dictionaryId: dictionaryId || undefined};

  if (!partOfSpeechId) {
    const response = await api.get<WordsResponse>('/words', {params: {...params, page, limit: PAGE_SIZE}});
    return response.data;
  }

  const response = await api.get<WordsResponse>('/words', {params: {...params, page: 1, limit: 100}});
  const filteredWords = response.data.data.filter((word) => word.partOfSpeechId === partOfSpeechId);
  const start = (page - 1) * PAGE_SIZE;
  return {data: filteredWords.slice(start, start + PAGE_SIZE), total: filteredWords.length};
}
