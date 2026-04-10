import { useCallback, useRef, useState } from 'react';

import { ConfirmDialog } from '../ui/ConfirmDialog';
import type { ConfirmDialogOptions } from './types';

const INITIAL_CONTENT = {
  title: '',
  description: '',
};

export const useConfirmDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dialogContent, setDialogContent] = useState(INITIAL_CONTENT);

  const resolverRef = useRef<((value: boolean) => void) | null>(null);

  const closeWithResult = useCallback((result: boolean) => {
    resolverRef.current?.(result);

    setDialogContent(INITIAL_CONTENT);
    setIsOpen(false);
  }, []);

  const showConfirmDialog = useCallback((options: ConfirmDialogOptions) => {
    setDialogContent({
      title: options.title,
      description: options.description,
    });
    setIsOpen(true);

    return new Promise<boolean>((resolve) => {
      if (resolverRef.current) {
        resolverRef.current(false);
      }

      resolverRef.current = resolve;
    });
  }, []);

  const confirmDialogElement = (
    <ConfirmDialog
      isOpen={isOpen}
      title={dialogContent.title}
      description={dialogContent.description}
      onConfirm={() => closeWithResult(true)}
      onCancel={() => closeWithResult(false)}
    />
  );

  return {
    confirmDialogElement,
    showConfirmDialog,
  };
};
