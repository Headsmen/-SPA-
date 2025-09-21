import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
  Stack,
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Controller, type Control, type FieldErrors } from 'react-hook-form';
import dayjs, { type Dayjs } from 'dayjs';

export interface FormField {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea' | 'date';
  required?: boolean;
  validation?: any;
  options?: { value: string | number; label: string }[];
  multiline?: boolean;
  rows?: number;
}

interface ReusableFormProps {
  control: Control<any>;
  errors: FieldErrors<any>;
  fields: FormField[];
}

export const ReusableForm: React.FC<ReusableFormProps> = ({
  control,
  errors,
  fields,
}) => {
  const renderField = (field: FormField) => {
    switch (field.type) {
      case 'select':
        return (
          <Controller
            name={field.name}
            control={control}
            rules={{
              required: field.required ? 'Это поле обязательно' : false,
              ...field.validation
            }}
            render={({ field: controllerField }) => (
              <FormControl fullWidth error={!!errors[field.name]}>
                <InputLabel>{field.label}</InputLabel>
                <Select
                  {...controllerField}
                  label={field.label}
                >
                  {field.options?.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
                {errors[field.name] && (
                  <FormHelperText>
                    {errors[field.name]?.message as string}
                  </FormHelperText>
                )}
              </FormControl>
            )}
          />
        );

      case 'textarea':
        return (
          <Controller
            name={field.name}
            control={control}
            rules={{
              required: field.required ? 'Это поле обязательно' : false,
              ...field.validation
            }}
            render={({ field: controllerField }) => (
              <TextField
                {...controllerField}
                label={field.label}
                multiline
                rows={field.rows || 4}
                error={!!errors[field.name]}
                helperText={errors[field.name]?.message as string}
                fullWidth
                variant="outlined"
              />
            )}
          />
        );

      case 'date':
        return (
          <Controller
            name={field.name}
            control={control}
            rules={{
              required: field.required ? 'Это поле обязательно' : false,
              ...field.validation
            }}
            render={({ field: controllerField }) => (
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label={field.label}
                  value={controllerField.value ? dayjs(controllerField.value) : null}
                  onChange={(date: Dayjs | null) => {
                    controllerField.onChange(date ? date.toISOString() : null);
                  }}
                  slotProps={{
                    textField: {
                      error: !!errors[field.name],
                      helperText: errors[field.name]?.message as string,
                      fullWidth: true,
                    },
                  }}
                />
              </LocalizationProvider>
            )}
          />
        );

      default:
        return (
          <Controller
            name={field.name}
            control={control}
            rules={{
              required: field.required ? 'Это поле обязательно' : false,
              ...field.validation
            }}
            render={({ field: controllerField }) => (
              <TextField
                {...controllerField}
                label={field.label}
                type={field.type || 'text'}
                error={!!errors[field.name]}
                helperText={errors[field.name]?.message as string}
                fullWidth
                variant="outlined"
                multiline={field.multiline}
                rows={field.rows}
              />
            )}
          />
        );
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Stack spacing={3}>
        {fields.map((field) => (
          <div key={field.name}>
            {renderField(field)}
          </div>
        ))}
      </Stack>
    </LocalizationProvider>
  );
};

export default ReusableForm;