// Foydalanuvchi ro'yxatlari va o'rganish holati (progress) uchun interface'lar.
import type {Word} from "../words/types.ts";

export interface Category {
  id: number;
  dictionaryId: number;
  title: string;
}

export interface CategoriesResponse {
  data: Category[];
  total: number;
}

export interface WordList {
  id: number;
  categoryId: number;
  title: string;
  wordCount: number;
}

export interface WordListsResponse {
  data: WordList[];
  total: number;
}

export interface WordListItem {
  wordListId: number;
  wordId: number;
  word: Word;
}

export type Status = 'new' | 'learning' | 'mastered';

export interface Progress {
  wordId: number;
  status: Status;
}

export interface ProgressResponse {
  data: Progress[];
  total: number;
}
