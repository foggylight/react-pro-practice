import { useEffect, useRef } from 'react';

const SOCKET_URL = 'wss://ws.postman-echo.com/raw';

export const WebSocketLogger = () => {
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    socketRef.current = new WebSocket(SOCKET_URL);

    socketRef.current.addEventListener('open', () => {
      socketRef.current?.send('WebSocketLogger connected');
    });

    socketRef.current.addEventListener('message', (event) => {
      console.log('Новое сообщение:', event.data);
    });

    socketRef.current.addEventListener('error', (event) => {
      console.error('WebSocket error:', event);
    });

    return () => {
      socketRef.current?.close();
    };
  }, []);

  return <p>Логи в консоли.</p>;
};
