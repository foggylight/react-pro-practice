import { useEffect, useRef, useState } from 'react';

export const PreviousInput = () => {
  const [value, setValue] = useState('');
  const [previousValue, setPreviousValue] = useState('');
  const previousValueRef = useRef('');

  useEffect(() => {
    setPreviousValue(previousValueRef.current);
    previousValueRef.current = value;
  }, [value]);

  return (
    <div>
      <input value={value} onChange={(event) => setValue(event.target.value)} />
      <p>Предыдущее значение: {previousValue}</p>
    </div>
  );
};
