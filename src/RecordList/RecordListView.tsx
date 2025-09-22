import { Box, Typography } from '@mui/material';
import { RecordItem } from './RecordItem';
import { type RecordType } from '../StoreRedux/recordsSlice';

interface RecordListViewProps {
  records: RecordType[];
  onEdit: (record: RecordType) => void;
  onDelete: (id: string) => void;
  onView: (record: RecordType) => void;
}

export const RecordListView: React.FC<RecordListViewProps> = ({
  records,
  onEdit,
  onDelete,
  onView,
}) => (
  <Box sx={{ mt: 3 }}>
    {records.map((record) => ( 
      <RecordItem
        key={record.id}
        record={record}
        onEdit={onEdit}
        onDelete={onDelete}
        onView={onView}
      />
    ))}
    
    {records.length === 0 && (
      <Typography textAlign="center" color="textSecondary">
        Записей пока нет
      </Typography>
    )}
  </Box>
);