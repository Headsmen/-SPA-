import { Button } from '@mui/material';
import { type ReactNode } from 'react';

interface ButtonAddProps {
  text: string;
  type: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  children?: ReactNode;
  disabled?: boolean;
  color?: 'primary' | 'secondary' | 'error' | 'success' | 'warning';
}

export const ButtonAdd: React.FC<ButtonAddProps> = ({
  text,
  type,
  onClick,
  children,
  disabled = false,
  color = 'primary'
}) => (
  <Button
    variant="contained"
    color={color}
    type={type}
    onClick={onClick}
    disabled={disabled}
    sx={{ mb: 2 }}
  >
    {children || text}
  </Button>
);