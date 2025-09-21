import React, { forwardRef } from 'react';
import {
  Modal,
  Box,
  Typography,
  Button,
  Stack,
  CircularProgress,
} from '@mui/material';
import { type ReactNode } from 'react';

const modalStyle = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  maxWidth: '90vw',
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

export interface ModalRef {
  open: () => void;
  close: () => void;
}

interface ModalComponentProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  onSubmit: () => void;
  loading?: boolean;
  submitText?: string;
  cancelText?: string;
  submitColor?: 'primary' | 'secondary' | 'error' | 'success' | 'warning';
}

const ModalComponent = forwardRef<ModalRef, ModalComponentProps>(({
  open,
  onClose,
  title,
  children,
  onSubmit,
  loading = false,
  submitText = 'Сохранить',
  cancelText = 'Отмена',
  submitColor = 'primary',
}, ref) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Box sx={modalStyle}>
        <Typography id="modal-title" variant="h6" component="h2" gutterBottom>
          {title}
        </Typography>
        
        {children}
        
        <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 3 }}>
          <Button 
            onClick={onClose} 
            variant="outlined"
            disabled={loading}
          >
            {cancelText}
          </Button>
          <Button 
            onClick={onSubmit} 
            variant="contained"
            color={submitColor}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : null}
          >
            {loading ? 'Сохранение...' : submitText}
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
});

ModalComponent.displayName = 'ModalComponent';

export { ModalComponent };