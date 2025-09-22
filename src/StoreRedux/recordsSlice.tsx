import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// Объявляем интерфейс без экспорта
interface RecordType {
  id: string;
  name: string;
  date: string;
  description: string;
  createdAt: string;
  updatedAt?: string;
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
    addRecord: (state, action: PayloadAction<Omit<RecordType, 'id' | 'createdAt'>>) => {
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

// Экспортируем тип отдельно
export type { RecordType };

export default recordsSlice.reducer;