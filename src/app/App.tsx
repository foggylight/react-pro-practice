import { useState } from 'react';

import {
  ClickTimer,
  DebouncedLogger,
  FocusTracker,
  PreviousInput,
  WebSocketLogger,
} from 'features/refExamples';

type PageKey =
  | 'clickTimer'
  | 'previousInput'
  | 'focusTracker'
  | 'debouncedLogger'
  | 'webSocketLogger';

const pageButtons: Array<{ key: PageKey; label: string }> = [
  { key: 'clickTimer', label: 'ClickTimer' },
  { key: 'previousInput', label: 'PreviousInput' },
  { key: 'focusTracker', label: 'FocusTracker' },
  { key: 'debouncedLogger', label: 'DebouncedLogger' },
  { key: 'webSocketLogger', label: 'WebSocketLogger' },
];

export const App = () => {
  const [activePage, setActivePage] = useState<PageKey>('clickTimer');

  return (
    <div>
      <header>
        {pageButtons.map((pageButton) => {
          return (
            <button
              key={pageButton.key}
              type="button"
              onClick={() => setActivePage(pageButton.key)}
            >
              {pageButton.label}
            </button>
          );
        })}
      </header>

      <main>
        {activePage === 'clickTimer' && <ClickTimer />}
        {activePage === 'previousInput' && <PreviousInput />}
        {activePage === 'focusTracker' && <FocusTracker />}
        {activePage === 'debouncedLogger' && <DebouncedLogger />}
        {activePage === 'webSocketLogger' && <WebSocketLogger />}
      </main>
    </div>
  );
};
