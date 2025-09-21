import { Button } from '@mui/material';
import { type ReactNode } from 'react';

interface ButtonAddProps {
  text: string;
  backgroundColor?: string;
  type: 'button' | 'submit' | 'reset';
  textColor?: string;
  onClick?: () => void;
  children?: ReactNode;
  disabled?: boolean;
  variant?: 'text' | 'outlined' | 'contained';
  color?: 'primary' | 'secondary' | 'error' | 'success' | 'warning';
}

export const ButtonAdd = ({
  text,
  backgroundColor,
  type,
  textColor,
  onClick,
  children,
  disabled = false,
  variant = 'contained',
  color = 'primary'
}: ButtonAddProps) => {
  return (
    <Button
      variant={variant}
      color={color}
      type={type}
      onClick={onClick}
      disabled={disabled}
      sx={{
        backgroundColor,
        color: textColor,
        '&:hover': backgroundColor ? {
          backgroundColor: `${backgroundColor}DD`
        } : undefined,
        '&:disabled': {
          backgroundColor: '#ccc'
        },
        mb: 2
      }}
    >
      {children || text}
    </Button>
  );
};