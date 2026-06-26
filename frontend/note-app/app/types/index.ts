// types/index.ts
export interface Note {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
}

export interface NoteFormData {
  title: string;
  content: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
  success?: boolean;
}
