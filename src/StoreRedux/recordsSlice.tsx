// StoreRedux/recordsSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// Экспортируем оба типа
export interface RecordType {
  id: string;
  name: string;
  date: string;
  description: string;
  createdAt: string;
  updatedAt?: string;
}

// Добавляем тип для формы данных
export interface RecordFormData {
  name: string;
  date: string;
  description: string;
  createdAt: string
}

interface RecordsState {
  items: RecordType[];
}

const initialState: RecordsState = {
  items: [],
};

const recordsSlice = createSlice({
  name: 'records',
  initialState,
  reducers: {
    addRecord: (state, action: PayloadAction<RecordFormData>) => { // Меняем на RecordFormData
      const newRecord: RecordType = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      state.items.push(newRecord);
    },
    
    updateRecord: (state, action: PayloadAction<RecordType>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = {
          ...action.payload,
          updatedAt: new Date().toISOString(),
        };
      }
    },
    
    deleteRecord: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
  },
});

export const { addRecord, updateRecord, deleteRecord } = recordsSlice.actions;
export const selectAllRecords = (state: { records: RecordsState }) => state.records.items;
export default recordsSlice.reducer;