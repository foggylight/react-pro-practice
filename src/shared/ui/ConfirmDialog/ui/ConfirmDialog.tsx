import { useContext } from 'react';
import { createPortal } from 'react-dom';

import { Theme, ThemeContext } from 'shared/lib/theme';

import styles from './ConfirmDialog.module.css';

type ConfirmDialogProps = {
  isOpen: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export const ConfirmDialog = ({
  isOpen,
  title,
  description,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => {
  const theme = useContext(ThemeContext);

  if (!isOpen) {
    return null;
  }

  const dialogRoot = document.getElementById('dialog-root') ?? document.body;

  return createPortal(
    <div
      className={`${styles.overlay} ${
        theme === Theme.Dark ? styles.overlayDark : styles.overlayLight
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-description"
        className={`${styles.dialog} ${theme === Theme.Dark ? styles.dialogDark : styles.dialogLight}`}
      >
        <h2 id="confirm-dialog-title" className={styles.title}>
          {title}
        </h2>
        <p id="confirm-dialog-description" className={styles.description}>
          {description}
        </p>
        <div className={styles.actions}>
          <button
            onClick={onCancel}
            className={`${styles.button} ${
              theme === Theme.Dark ? styles.buttonDarkSecondary : styles.buttonLightSecondary
            }`}
          >
            Отмена
          </button>
          <button
            onClick={onConfirm}
            className={`${styles.button} ${
              theme === Theme.Dark ? styles.buttonDarkPrimary : styles.buttonLightPrimary
            }`}
          >
            Подтвердить
          </button>
        </div>
      </div>
    </div>,
    dialogRoot
  );
};
