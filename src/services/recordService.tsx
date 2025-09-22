import { type RecordType } from '../StoreRedux/recordsSlice';

const STORAGE_KEY = 'records';

export const recordService = {
  getRecords(): RecordType[] {
    try {
      if (typeof window === 'undefined') return [];
      const records = localStorage.getItem(STORAGE_KEY);
      return records ? JSON.parse(records) : [];
    } catch (error) {
      console.error('Error getting records from localStorage:', error);
      return [];
    }
  },

  saveRecords(records: RecordType[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
      console.error('Error saving records to localStorage:', error);
    }
  },

  addRecord(record: Omit<RecordType, 'id'>): RecordType {
    const records = this.getRecords();
    const newRecord: RecordType = {
      ...record,
      id: this.generateId(),
    };
    
    const updatedRecords = [...records, newRecord];
    this.saveRecords(updatedRecords);
    return newRecord;
  },

  updateRecord(updatedRecord: RecordType): RecordType | null {
    const records = this.getRecords();
    const index = records.findIndex(record => record.id === updatedRecord.id);
    
    if (index === -1) return null;
    
    records[index] = updatedRecord;
    this.saveRecords(records);
    return updatedRecord;
  },

  deleteRecord(id: string): boolean {
    const records = this.getRecords();
    const filteredRecords = records.filter(record => record.id !== id);
    
    if (filteredRecords.length === records.length) return false;
    
    this.saveRecords(filteredRecords);
    return true;
  },

  generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
};