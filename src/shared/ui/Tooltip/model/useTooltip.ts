import { useCallback, useEffect, useRef } from 'react';

import { TooltipPosition, type TooltipPositionType } from './types';

type UseTooltipOptions = {
  position?: TooltipPositionType;
  offset?: number;
  isOpen: boolean;
};

const DEFAULT_OFFSET = 8;

export const useTooltip = ({
  position = TooltipPosition.Top,
  offset = DEFAULT_OFFSET,
  isOpen,
}: UseTooltipOptions) => {
  const triggerRef = useRef<HTMLElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  const setTriggerRef = useCallback((node: HTMLElement | null) => {
    triggerRef.current = node;
  }, []);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const tooltip = tooltipRef.current;

    if (!trigger || !tooltip) {
      return;
    }

    const triggerRect = trigger.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    let top = 0;
    let left = 0;

    if (position === TooltipPosition.Top) {
      top = triggerRect.top - tooltipRect.height - offset;
      left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
    }

    if (position === TooltipPosition.Bottom) {
      top = triggerRect.bottom + offset;
      left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2;
    }

    if (position === TooltipPosition.Left) {
      top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
      left = triggerRect.left - tooltipRect.width - offset;
    }

    if (position === TooltipPosition.Right) {
      top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2;
      left = triggerRect.right + offset;
    }

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
  }, [offset, position]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    updatePosition();

    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen, updatePosition]);

  const setTooltipRef = useCallback(
    (node: HTMLDivElement | null) => {
      tooltipRef.current = node;

      if (node) {
        updatePosition();
      }
    },
    [updatePosition]
  );

  return {
    setTriggerRef,
    setTooltipRef,
  };
};
