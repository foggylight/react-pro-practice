import { useRef } from 'react';

export const FocusTracker = () => {
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const secondInputRef = useRef<HTMLInputElement | null>(null);
  const focusChangeCountRef = useRef(0);

  const handleFocusCapture = (event: React.FocusEvent<HTMLInputElement>) => {
    if (!(event.relatedTarget instanceof HTMLInputElement)) {
      return;
    }

    const isFocusChanged =
      event.relatedTarget === firstInputRef.current ||
      event.relatedTarget === secondInputRef.current;

    if (!isFocusChanged) {
      return;
    }

    focusChangeCountRef.current += 1;
    console.log(`Переходов фокуса между полями: ${focusChangeCountRef.current}`);
  };

  const focusFirstInput = () => {
    firstInputRef.current?.focus();
  };

  return (
    <div>
      <input ref={firstInputRef} placeholder="Первое поле" onFocusCapture={handleFocusCapture} />
      <input ref={secondInputRef} placeholder="Второе поле" onFocusCapture={handleFocusCapture} />
      <button type="button" onClick={focusFirstInput}>
        Сфокусировать на первом
      </button>
    </div>
  );
};
