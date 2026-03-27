import type { ButtonHTMLAttributes, ReactNode } from 'react';

import styles from './Button.module.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export const Button = ({ children, className, ...props }: ButtonProps) => {
  const buttonClassName = className ? `${styles.button} ${className}` : styles.button;

  return (
    <button className={buttonClassName} {...props}>
      {children}
    </button>
  );
};
