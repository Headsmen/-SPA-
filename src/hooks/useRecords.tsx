// hooks/useRecords.ts
import { useState, useEffect } from 'react';
import { type RecordType, type RecordFormData } from '../StoreRedux/recordsSlice'; // Импортируем RecordFormData
import { recordService } from '../services/recordService';

export const useRecords = () => {
  const [records, setRecords] = useState<RecordType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = () => {
    try {
      const storedRecords = recordService.getRecords();
      setRecords(storedRecords);
    } catch (error) {
      console.error('Error loading records:', error);
    } finally {
      setLoading(false);
    }
  };

  // Меняем тип на RecordFormData
  const addRecord = (recordData: RecordFormData) => {
    const newRecord = recordService.addRecord(recordData);
    setRecords(prev => [...prev, newRecord]);
    return newRecord;
  };

  const updateRecord = (record: RecordType) => {
    const updatedRecord = recordService.updateRecord(record);
    if (updatedRecord) {
      setRecords(prev => prev.map(r => r.id === record.id ? updatedRecord : r));
    }
    return updatedRecord;
  };

  const deleteRecord = (id: string) => {
    const success = recordService.deleteRecord(id);
    if (success) {
      setRecords(prev => prev.filter(record => record.id !== id));
    }
    return success;
  };

  return {
    records,
    loading,
    addRecord,
    updateRecord,
    deleteRecord,
    refreshRecords: loadRecords,
  };
};