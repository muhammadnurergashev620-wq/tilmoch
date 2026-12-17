// Tarjima uchun so'z qidirish: lug'atdan aynan shu yozilishdagi so'zni topib, to'liq ma'lumotini oladi.
// Backendda tarjima endpointi yo'q, shuning uchun tarjima lug'atdagi so'zdan olinadi.
import {api, getErrorText} from "../common/api.ts";
import type {WordFull, WordsResponse} from "../words/types.ts";

export interface FindResult {
  query: string;
  word: WordFull | null;
  errorText: string;
}

export async function findWord(dictionaryId: number, query: string): Promise<FindResult> {
  try {
    const params = {dictionaryId, search: query, limit: 100};
    const response = await api.get<WordsResponse>('/words', {params});
    const found = response.data.data.find((word) => word.value.toLowerCase() === query.toLowerCase());
    if (!found) return {query, word: null, errorText: ''};

    const fullResponse = await api.get<WordFull>(`/words/${found.id}/full`);
    return {query, word: fullResponse.data, errorText: ''};
  } catch (error) {
    return {query, word: null, errorText: getErrorText(error)};
  }
}
