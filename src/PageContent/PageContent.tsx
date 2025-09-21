import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { ButtonAdd } from "../Button/ButtonAdd";
import { ModalComponent, type ModalRef } from "../Modal/ModalComponent";
import { ReusableForm, type FormField } from "../Form/FormModal";
import { 
  addRecord, 
  updateRecord, 
  deleteRecord, 
  selectAllRecords,
  type Record
} from "../StoreRedux/recordsSlice";
import dayjs from 'dayjs';
import { Typography, Box, IconButton } from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

interface FormData {
  name: string;
  date: string;
  description: string;
}

export const PageContent = () => {
  const dispatch = useDispatch();
  const records = useSelector(selectAllRecords);
  const modalRef = useRef<ModalRef>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingRecord, setEditingRecord] = useState<Record | null>(null);
  const [viewingRecord, setViewingRecord] = useState<Record | null>(null);

  const today = dayjs();

  const { control, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      name: "",
      date: today.toISOString(),
      description: ""
    }
  });

  const formFields: FormField[] = [
    {
      name: "name",
      label: "Название",
      type: "text",
      required: true,
      validation: {
        minLength: {
          value: 2,
          message: "Минимальная длина 2 символа"
        }
      }
    },
    {
      name: "date",
      label: "Дата",
      type: "date",
      required: true,
      validation: {
        validate: (value: string | null) => {
          if (!value) return "Дата обязательна";
          return true;
        }
      }
    },
    {
      name: "description",
      label: "Описание",
      type: "textarea",
      rows: 4,
      validation: {
        maxLength: {
          value: 500,
          message: "Максимальная длина 500 символов"
        }
      }
    }
  ];

  useEffect(() => {
    if (editingRecord) {
      setValue('name', editingRecord.name);
      setValue('date', editingRecord.date);
      setValue('description', editingRecord.description || "");
      setIsModalOpen(true);
    }
  }, [editingRecord, setValue]);

  const handleOpenModal = () => {
    setEditingRecord(null);
    reset({
      name: "",
      date: today.toISOString(),
      description: ""
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingRecord(null);
    reset({
      name: "",
      date: today.toISOString(),
      description: ""
    });
  };

  const onFormSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      if (editingRecord) {
        dispatch(updateRecord({ 
          id: editingRecord.id, 
          name: data.name,
          date: data.date ? dayjs(data.date).format('YYYY-MM-DD') : today.format('YYYY-MM-DD'),
          description: data.description
        }));
      } else {
        dispatch(addRecord({
          name: data.name,
          date: data.date ? dayjs(data.date).format('YYYY-MM-DD') : today.format('YYYY-MM-DD'),
          description: data.description
        }));
      }
      handleCloseModal();
    } catch (error) {
      console.error("Ошибка:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleModalSubmit = () => {
    handleSubmit(onFormSubmit)();
  };

  const handleDeleteRecord = (id: string) => {
    dispatch(deleteRecord(id));
  };

  const handleEdit = (record: Record) => {
    setEditingRecord(record);
  };

  const handleView = (record: Record) => {
    setViewingRecord(record);
  };

  return (
    <Box sx={{ p: 3 }}>
      <ButtonAdd
        text="Добавить запись"
        backgroundColor="blue"
        type="button"
        textColor="white"
        onClick={handleOpenModal}
      />
      
      {/* Список записей */}
      <Box sx={{ mt: 3 }}>
        {records.map((record) => (
          <Box key={record.id} sx={{ 
            p: 2, 
            mb: 2, 
            border: '1px solid', 
            borderColor: 'grey.300',
            borderRadius: 1,
            position: 'relative'
          }}>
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
                onClick={() => handleEdit(record)}
                sx={{ mr: 1 }}
              >
                <EditIcon />
              </IconButton>
              <IconButton
                size="small"
                onClick={() => handleDeleteRecord(record.id)}
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          </Box>
        ))}
        
        {records.length === 0 && (
          <Typography textAlign="center" color="textSecondary">
            Записей пока нет
          </Typography>
        )}
      </Box>
      
      <ModalComponent
        ref={modalRef}
        open={isModalOpen}
        onClose={handleCloseModal}
        title={editingRecord ? "Редактировать запись" : "Добавить новую запись"}
        onSubmit={handleModalSubmit}
        loading={loading}
        submitText={editingRecord ? "Обновить" : "Добавить"}
        cancelText="Отменить"
      >
        <ReusableForm
          control={control}
          errors={errors}
          fields={formFields}
        />
      </ModalComponent>

      {/* Диалог просмотра записи */}
      <ModalComponent
        open={!!viewingRecord}
        onClose={() => setViewingRecord(null)}
        title="Просмотр записи"
        onSubmit={() => {
          if (viewingRecord) {
            handleEdit(viewingRecord);
            setViewingRecord(null);
          }
        }}
        submitText="Редактировать"
        cancelText="Закрыть"
      >
        {viewingRecord && (
          <Box>
            <Typography variant="h6" gutterBottom>
              {viewingRecord.name}
            </Typography>
            <Typography color="textSecondary" gutterBottom>
              Дата: {dayjs(viewingRecord.date).format('DD.MM.YYYY')}
            </Typography>
            {viewingRecord.description && (
              <Typography paragraph>
                {viewingRecord.description}
              </Typography>
            )}
            <Typography variant="caption" color="textSecondary">
              Создано: {dayjs(viewingRecord.createdAt).format('DD.MM.YYYY HH:mm')}
            </Typography>
          </Box>
        )}
      </ModalComponent>
    </Box>
  );
};

export default PageContent;