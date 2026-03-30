import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';

import { LoginPage } from './LoginPage';
import { ProfilePage } from './ProfilePage';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicPage } from './PublicPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/public" replace />,
  },
  {
    path: '*',
    element: <Navigate to="/public" replace />,
  },
  {
    path: '/public',
    element: <PublicPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/profile',
        element: <ProfilePage />,
      },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
