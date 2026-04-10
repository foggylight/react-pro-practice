import { useState } from 'react';

import { Theme, ThemeContext, type ThemeType } from 'shared/lib/theme';
import { Tooltip, TooltipPosition, useConfirmDialog } from 'shared/ui';

import styles from './PortalShowcase.module.css';

export const PortalShowcase = () => {
  const [isDeleted, setIsDeleted] = useState(false);
  const [theme, setTheme] = useState<ThemeType>(Theme.Light);

  const { confirmDialogElement, showConfirmDialog } = useConfirmDialog();

  const handleDelete = async () => {
    const result = await showConfirmDialog({
      title: 'Удалить элемент?',
      description: 'Это действие необратимо.',
    });

    setIsDeleted(result);
  };

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === Theme.Light ? Theme.Dark : Theme.Light));
  };

  return (
    <ThemeContext.Provider value={theme}>
      <div className={styles.page}>
        <div className={styles.themeControls}>
          <span>Текущая тема: {theme}</span>
          <button onClick={handleToggleTheme}>
            Переключить на {theme === Theme.Light ? Theme.Dark : Theme.Light}
          </button>
        </div>

        <Tooltip content="подсказка" position={TooltipPosition.Bottom}>
          <div className={styles.hoverArea}>Наведи на меня</div>
        </Tooltip>

        <div className={styles.elementArea}>
          <button onClick={handleDelete}>Удалить</button>
          {!isDeleted && <div className={styles.element}>Тут элемент</div>}
        </div>

        {confirmDialogElement}
      </div>
    </ThemeContext.Provider>
  );
};
