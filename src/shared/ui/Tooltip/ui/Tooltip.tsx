import { cloneElement, useContext, useState } from 'react';
import type { HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';
import { createPortal } from 'react-dom';

import { Theme, ThemeContext } from 'shared/lib/theme';

import type { TooltipPositionType } from '../model/types';
import { useTooltip } from '../model/useTooltip';

import styles from './Tooltip.module.css';

type TooltipProps = {
  children: ReactElement<HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> }>;
  content: ReactNode;
  position?: TooltipPositionType;
  offset?: number;
};

export const Tooltip = ({ children, content, position, offset }: TooltipProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useContext(ThemeContext);

  const { setTriggerRef, setTooltipRef } = useTooltip({
    position,
    offset,
    isOpen,
  });

  const portalRoot = document.getElementById('tooltip-root');

  return (
    <>
      {cloneElement(children, {
        onMouseEnter: () => setIsOpen(true),
        onMouseLeave: () => setIsOpen(false),
        ref: setTriggerRef,
      })}
      {isOpen && portalRoot
        ? createPortal(
            <div
              ref={setTooltipRef}
              className={`${styles.tooltip} ${
                theme === Theme.Dark ? styles.tooltipDark : styles.tooltipLight
              }`}
            >
              {content}
            </div>,
            portalRoot
          )
        : null}
    </>
  );
};
