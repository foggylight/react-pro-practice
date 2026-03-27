import { useEffect, useRef, useState } from 'react';

export const DebouncedLogger = () => {
  const [value, setValue] = useState('');
  const timeoutRef = useRef<number | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;

    setValue(nextValue);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      console.log(nextValue);
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return <input value={value} onChange={handleChange} placeholder="Введите текст" />;
};
