export interface Record {
  id: string;
  name: string;
  date: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface RecordFormData {
  name: string;
  date: string | null;
  description: string;
}