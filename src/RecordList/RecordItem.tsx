import { Box, Typography, IconButton } from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import dayjs from 'dayjs';
import { type RecordType } from '../StoreRedux/recordsSlice';

interface RecordItemProps {
  record: RecordType;
  onEdit: (record: RecordType) => void;
  onDelete: (id: string) => void;
  onView: (record: RecordType) => void;
}

export const RecordItem: React.FC<RecordItemProps> = ({
  record,
  onEdit,
  onDelete,
  onView,
}) => (
  <Box 
    sx={{  
      p: 2, 
      mb: 2, 
      border: '1px solid', 
      borderColor: 'grey.300',
      borderRadius: 1,
      position: 'relative',
      cursor: 'pointer',
      '&:hover': { bgcolor: 'grey.50' }
    }}
    onClick={() => onView(record)}
  >
    <Typography variant="h6">{record.name}</Typography>
    <Typography color="textSecondary">
      Дата: {dayjs(record.date).format('DD.MM.YYYY')}
    </Typography>
    {record.description && (
      <Typography sx={{ mt: 1 }}>{record.description}</Typography>
    )}
    <Typography variant="caption" color="textSecondary">
      Создано: {dayjs(record.createdAt).format('DD.MM.YYYY HH:mm')}
    </Typography>
    
    <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
      <IconButton
        size="small"
        onClick={(e) => { e.stopPropagation(); onEdit(record); }}
        sx={{ mr: 1 }}
      >
        <EditIcon />
      </IconButton>
      <IconButton
        size="small"
        onClick={(e) => { e.stopPropagation(); onDelete(record.id); }}
        color="error"
      >
        <DeleteIcon />
      </IconButton>
    </Box>
  </Box>
);