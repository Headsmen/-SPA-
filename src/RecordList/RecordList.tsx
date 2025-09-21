import {
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Box,
  Typography,
  Paper,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  CalendarToday as DateIcon,
} from '@mui/icons-material';
import { type Record } from '../types/types';
import dayjs from 'dayjs';

interface RecordsListProps {
  records: Record[];
  onEdit: (record: Record) => void;
  onDelete: (id: string) => void;
  onView: (record: Record) => void;
}

export const RecordsList: React.FC<RecordsListProps> = ({
  records,
  onEdit,
  onDelete,
  onView,
}) => {
  if (records.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="textSecondary">
          Записей пока нет
        </Typography>
      </Paper>
    );
  }

  return (
    <List>
      {records.map((record) => (
        <Paper key={record.id} sx={{ mb: 2 }}>
          <ListItem onClick={() => onView(record)} sx={{ cursor: 'pointer' }}>
            <Box sx={{ flexGrow: 1 }}>
              <ListItemText
                primary={record.name}
                secondary={
                  <Box sx={{ mt: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                      <DateIcon sx={{ fontSize: 16, mr: 0.5 }} />
                      <Typography variant="body2" color="textSecondary">
                        {dayjs(record.date).format('DD.MM.YYYY')}
                      </Typography>
                    </Box>
                    {record.description && (
                      <Typography variant="body2" color="textSecondary" noWrap>
                        {record.description}
                      </Typography>
                    )}
                    <Typography variant="caption" color="textSecondary">
                      Создано: {dayjs(record.createdAt).format('DD.MM.YYYY HH:mm')}
                    </Typography>
                  </Box>
                }
              />
            </Box>
            <ListItemSecondaryAction>
              <IconButton
                edge="end"
                aria-label="edit"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(record);
                }}
                sx={{ mr: 1 }}
              >
                <EditIcon />
              </IconButton>
              <IconButton
                edge="end"
                aria-label="delete"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(record.id);
                }}
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        </Paper>
      ))}
    </List>
  );
};

export default RecordsList;