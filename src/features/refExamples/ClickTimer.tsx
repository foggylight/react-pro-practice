import { useRef } from 'react';

interface ClickData {
  startTime: number | null;
  clickCount: number;
}

export const ClickTimer = () => {
  const clickDataRef = useRef<ClickData>({
    startTime: null,
    clickCount: 0,
  });

  const handleClick = () => {
    const currentTimestamp = Date.now();

    if (clickDataRef.current.startTime === null) {
      clickDataRef.current.startTime = currentTimestamp;
    }

    clickDataRef.current.clickCount += 1;

    const timeSinceFirstClick = currentTimestamp - clickDataRef.current.startTime;

    console.log(`Время с первого клика: ${timeSinceFirstClick}`);
    console.log(`Всего кликов: ${clickDataRef.current.clickCount}`);
  };

  return <button onClick={handleClick}>клик</button>;
};
