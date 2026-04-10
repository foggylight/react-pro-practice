export const TooltipPosition = {
  Top: 'top',
  Bottom: 'bottom',
  Left: 'left',
  Right: 'right',
};

export type TooltipPositionType = (typeof TooltipPosition)[keyof typeof TooltipPosition];
