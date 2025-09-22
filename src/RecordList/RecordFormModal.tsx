// RecordFormModal.tsx
import { useForm } from 'react-hook-form';
import { ModalComponent } from '../Modal/ModalComponent';
import { ReusableForm, type FormField } from '../Form/FormModal';
import dayjs from 'dayjs';
import { type RecordType, type RecordFormData } from '../StoreRedux/recordsSlice'; // Импортируем RecordFormData отсюда
import { useEffect } from 'react';

interface RecordFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: RecordFormData) => void;
  loading?: boolean;
  record?: RecordType | null;
}

// Удаляем локальное определение RecordFormData, используем импортированное

const formFields: FormField[] = [
  // ... существующие поля без изменений
  {
    name: 'name',
    label: 'Название',
    type: 'text',
    required: true,
    validation: {
      minLength: { value: 2, message: 'Минимальная длина 2 символа' }
    }
  },
  {
    name: 'date',
    label: 'Дата',
    type: 'date',
    required: true,
    validation: {
      validate: (value: string | null) => value ? true : 'Дата обязательна'
    }
  },
  {
    name: 'description',
    label: 'Описание',
    type: 'textarea',
    rows: 4,
    validation: {
      maxLength: { value: 500, message: 'Максимальная длина 500 символов' }
    }
  }
];

export const RecordFormModal: React.FC<RecordFormModalProps> = ({
  open,
  onClose,
  onSubmit,
  loading = false,
  record,
}) => {
  const { control, handleSubmit, reset } = useForm<RecordFormData>();

  // Сброс формы при изменении режима (создание/редактирование) или открытии/закрытии
  useEffect(() => {
    if (open) {
      reset({
        name: record?.name || '',
        date: record?.date || dayjs().format('YYYY-MM-DD'),
        description: record?.description || ''
      });
    }
  }, [open, record, reset]);

  const handleFormSubmit = (data: RecordFormData) => {
    onSubmit({
      ...data,
      date: data.date ? dayjs(data.date).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD')
    });
    
    // Сбросить форму после отправки если это новая запись
    if (!record) {
      reset({
        name: '',
        date: dayjs().format('YYYY-MM-DD'),
        description: ''
      });
    }
  };

  const handleClose = () => {
    // Сбросить форму при закрытии модального окна
    reset({
      name: '',
      date: dayjs().format('YYYY-MM-DD'),
      description: ''
    });
    onClose();
  };

  return (
    <ModalComponent
      open={open}
      onClose={handleClose}
      title={record ? 'Редактировать запись' : 'Добавить новую запись'}
      onSubmit={handleSubmit(handleFormSubmit)}
      loading={loading}
      submitText={record ? 'Обновить' : 'Добавить'}
      cancelText="Отменить"
    >
      <ReusableForm
        control={control}
        errors={{}}
        fields={formFields}
      />
    </ModalComponent>
  );
};