import React from 'react';
import clsx from 'clsx';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  isLoading?: boolean;
}

export function Button({ 
  children, 
  variant = 'primary', 
  className, 
  isLoading, 
  disabled, 
  ...props 
}: ButtonProps) {
  return (
    <button
      className={clsx(styles.btn, styles[variant], "px-6 py-2.5", className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <span className={styles.loader} />}
      {children}
    </button>
  );
}
