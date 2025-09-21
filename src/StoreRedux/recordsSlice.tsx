import { createSlice, nanoid } from '@reduxjs/toolkit';
import { type PayloadAction } from '@reduxjs/toolkit';


export interface Record {
  id: string;
  name: string;
  date: string;
  description: string;
  createdAt: string;
  updatedAt?: string;
}

interface RecordsState {
  items: Record[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: RecordsState = {
  items: [],
  status: 'idle',
  error: null,
};

const recordsSlice = createSlice({
  name: 'records',
  initialState,
  reducers: {
    addRecord: {
      reducer: (state, action: PayloadAction<Record>) => {
        state.items.push(action.payload);
      },
      prepare: (data: Omit<Record, 'id' | 'createdAt'>) => {
        return {
          payload: {
            id: nanoid(),
            createdAt: new Date().toISOString(),
            ...data,
          },
        };
      },
    },
    updateRecord: (state, action: PayloadAction<{id: string} & Partial<Record>>) => {
      const { id, ...updatedData } = action.payload;
      const existingRecord = state.items.find(item => item.id === id);
      if (existingRecord) {
        Object.assign(existingRecord, {
          ...updatedData,
          updatedAt: new Date().toISOString(),
        });
      }
    },
    deleteRecord: (state, action: PayloadAction<string>) => {
      const index = state.items.findIndex(item => item.id === action.payload);
      if (index !== -1) {
        state.items.splice(index, 1);
      }
    },
    clearAllRecords: (state) => {
      state.items = [];
    },
  },
});

export const { addRecord, updateRecord, deleteRecord, clearAllRecords } = recordsSlice.actions;

export const selectAllRecords = (state: { records: RecordsState }) => state.records.items;
export const selectRecordById = (state: { records: RecordsState }, recordId: string) => 
  state.records.items.find(item => item.id === recordId);

export default recordsSlice.reducer;