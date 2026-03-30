import { AppRouter } from 'features/authRouting/AppRouter';
import { AuthProvider } from 'features/authRouting/AuthContext';

import { QueryProvider } from './providers';

export const App = () => {
  return (
    <QueryProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </QueryProvider>
  );
};
