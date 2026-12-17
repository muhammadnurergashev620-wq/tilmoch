// So'z muharriri uchun turlar: GET /words/:id/full javobining shakli.
import type {PartOfSpeech, Word} from "./types.ts";

export interface Pronunciation {
  id: number;
  categoryId: number;
  value: string;
  audio: string | null;
  category: { title: string };
}

export interface TextItem {
  id: number;
  value: string;
  notes: string | null;
}

export interface Example {
  id: number;
  value: string;
  usage: string;
}

export interface MeaningRelation {
  targetMeaningId: number;
  relationType: string;
  targetMeaning: { id: number; value: string; shortValue: string | null };
}

export interface Meaning {
  id: number;
  value: string;
  shortValue: string | null;
  notes: string | null;
  cefrLevel: string | null;
  position: number;
  translations: TextItem[];
  examples: Example[];
  collocations: TextItem[];
  properties: { propertyId: number }[];
  domains: { domainId: number }[];
  outgoingRelations: MeaningRelation[];
}

export interface WordFull extends Word {
  partOfSpeech: PartOfSpeech;
  pronunciations: Pronunciation[];
  meanings: Meaning[];
}
