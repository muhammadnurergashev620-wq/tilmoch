// "Bilaman" holatidagi barcha so'zlarning id larini oladi (backend bir martada 100 tadan beradi).
import {api} from "../common/api.ts";
import type {ProgressResponse} from "./types.ts";

export async function getMasteredWordIds() {
  const wordIds: number[] = [];
  let page = 1;
  let hasMore = true;
  while (hasMore) {
    const response = await api.get<ProgressResponse>('/progress', {params: {status: 'mastered', limit: 100, page}});
    response.data.data.forEach((progress) => wordIds.push(progress.wordId));
    hasMore = response.data.data.length > 0 && wordIds.length < response.data.total;
    page = page + 1;
  }
  return wordIds;
}
