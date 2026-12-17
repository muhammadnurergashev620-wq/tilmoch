// Lug'at ma'lumotlari uchun interface'lar: til, lug'at, so'z, ma'no va boshqalar.
// Ro'yxat ko'rinishidagi javoblar { data, total } shaklida keladi.

export interface Language {
  id: number;
  title: string;
  nativeTitle: string;
  shortCode: string;
}

export interface LanguagesResponse {
  data: Language[];
  total: number;
}

export interface Dictionary {
  id: number;
  title: string;
  sourceLanguageId: number;
  targetLanguageId: number;
  wordCount: number;
  isActive: boolean;
}

export interface DictionariesResponse {
  data: Dictionary[];
  total: number;
}

export interface PartOfSpeech {
  id: number;
  title: string;
  shortTitle: string | null;
}

export interface PartsOfSpeechResponse {
  data: PartOfSpeech[];
  total: number;
}

export interface Domain {
  id: number;
  title: string;
  parentId: number | null;
}

export interface DomainsResponse {
  data: Domain[];
  total: number;
}

export interface Word {
  id: number;
  dictionaryId: number;
  partOfSpeechId: number;
  value: string;
}

export interface WordsResponse {
  data: Word[];
  total: number;
}

export interface Pronunciation {
  id: number;
  value: string;
  audio: string | null;
}

export interface Translation {
  id: number;
  value: string;
}

export interface Example {
  id: number;
  value: string;
  usage: string;
}

export interface Collocation {
  id: number;
  value: string;
}

export interface Relation {
  relationType: string;
  targetMeaning: {
    id: number;
    wordId: number;
    value: string;
  };
}

export interface Meaning {
  id: number;
  value: string;
  translations: Translation[];
  examples: Example[];
  collocations: Collocation[];
  properties: { property: { id: number; value: string } }[];
  domains: { domain: { id: number; title: string } }[];
  outgoingRelations: Relation[];
}

export interface WordFull extends Word {
  partOfSpeech: PartOfSpeech;
  pronunciations: Pronunciation[];
  meanings: Meaning[];
}
