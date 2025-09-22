import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/hooks';
import { 
  addRecord, 
  updateRecord, 
  deleteRecord, 
  selectAllRecords, 
  type RecordType 
} from '../StoreRedux/recordsSlice';
import { ButtonAdd } from '../Button/ButtonAdd';
import { RecordListView } from '../RecordList/RecordListView';
import { RecordFormModal, type RecordFormData } from '../RecordList/RecordFormModal';
import { RecordViewModal } from '../RecordList/RecordViewModal';
import { Box } from '@mui/material';

export const PageContent: React.FC = () => {
  const dispatch = useAppDispatch();
  const records = useAppSelector(selectAllRecords);
  
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<RecordType | null>(null);
  const [viewingRecord, setViewingRecord] = useState<RecordType | null>(null);

  const handleOpenForm = () => {
    setEditingRecord(null);
    setIsFormModalOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormModalOpen(false);
    setEditingRecord(null);
  };

  const handleFormSubmit = (data: RecordFormData) => {
    if (editingRecord) {
      dispatch(updateRecord({ 
        ...editingRecord,
        ...data 
      }));
    } else {
      dispatch(addRecord(data));
    }
    handleCloseForm();
  };

  const handleEdit = (record: RecordType) => {
    setEditingRecord(record);
    setIsFormModalOpen(true);
  };

  const handleDelete = (id: string) => {
    dispatch(deleteRecord(id));
  };

  const handleView = (record: RecordType) => {
    setViewingRecord(record);
  };

  const handleCloseView = () => {
    setViewingRecord(null);
  };

  return (
    <Box sx={{ p: 3 }}>
      <ButtonAdd
        text="Добавить запись"
        type="button"
        onClick={handleOpenForm}
      />
      
      <RecordListView
        records={records}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />
      
      <RecordFormModal
        open={isFormModalOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        record={editingRecord}
      />
      
      <RecordViewModal
        record={viewingRecord}
        onClose={handleCloseView}
        onEdit={handleEdit}
      />
    </Box>
  );
};

export default PageContent;