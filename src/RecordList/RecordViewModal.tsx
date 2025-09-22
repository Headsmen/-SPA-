import { Box, Typography } from '@mui/material';
import { ModalComponent } from '../Modal/ModalComponent';
import dayjs from 'dayjs';
import { type RecordType } from '../StoreRedux/recordsSlice';

interface RecordViewModalProps {
  record: RecordType | null;
  onClose: () => void;
  onEdit: (record: RecordType) => void;
}

export const RecordViewModal: React.FC<RecordViewModalProps> = ({
  record,
  onClose,
  onEdit,
}) => (
  <ModalComponent
    open={!!record}
    onClose={onClose}
    title="Просмотр записи"
    onSubmit={() => record && onEdit(record)}
    submitText="Редактировать"
    cancelText="Закрыть"
  >
    {record && (
      <Box>
        <Typography variant="h6" gutterBottom>
          {record.name}
        </Typography>
        <Typography color="textSecondary" gutterBottom>
          Дата: {dayjs(record.date).format('DD.MM.YYYY')}
        </Typography>
        {record.description && (
          <Typography paragraph>
            {record.description}
          </Typography>
        )}
        <Typography variant="caption" color="textSecondary">
          Создано: {dayjs(record.createdAt).format('DD.MM.YYYY HH:mm')}
        </Typography>
      </Box>
    )}
  </ModalComponent>
);