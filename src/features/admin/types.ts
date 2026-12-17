// Admin panelda ishlatiladigan ma'lumot turlari (backend javoblari bo'yicha).
// Ro'yxatlar { data, total } ko'rinishida keladi.

export interface ListResponse<T> {
  data: T[];
  total: number;
}

export interface Language {
  id: number;
  title: string;
  nativeTitle: string;
  shortCode: string;
  isRtl: boolean;
}

export interface Dictionary {
  id: number;
  title: string;
  description: string | null;
  sourceLanguageId: number;
  targetLanguageId: number;
  wordCount: number;
  isActive: boolean;
}

export interface PartOfSpeech {
  id: number;
  languageId: number;
  title: string;
  shortTitle: string | null;
  description: string | null;
}

export interface PropertyCategory {
  id: number;
  languageId: number;
  title: string;
  isMutuallyExclusive: boolean;
}

export interface Property {
  id: number;
  categoryId: number;
  value: string;
}

export interface Domain {
  id: number;
  languageId: number;
  parentId: number | null;
  title: string;
}

export interface PronunciationCategory {
  id: number;
  languageId: number;
  title: string;
  description: string | null;
}

export interface RelationRule {
  id: number;
  languageId: number;
  sourcePartOfSpeechId: number;
  targetPartOfSpeechId: number;
  relationType: string;
}

export interface Word {
  id: number;
  dictionaryId: number;
  partOfSpeechId: number;
  value: string;
}

export interface AdminUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  gender: string;
  birthDate: string;
  role: string;
}

export interface Role {
  id: number;
  title: string;
  description: string | null;
}

export interface Permission {
  id: number;
  resource: string;
  action: string;
  description: string | null;
  isTeacherOnly: boolean;
  isStudentOnly: boolean;
}

export interface UserDetailsData extends AdminUser {
  phoneNumbers: { id: number; phoneNumber: string }[];
  student: { userId: number; rating: number } | null;
  teacher: { userId: number; resume: string | null; yearsOfExperience: number; isHeadTeacher: boolean } | null;
}
