import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

import { getCurrentUser } from 'shared/api';

import { useAuth } from './useAuth';

export const ProfilePage = () => {
  const navigate = useNavigate();
  const { token, setToken, setUser } = useAuth();

  const { data, isPending, isError } = useQuery({
    queryKey: ['currentUser', token],
    queryFn: () => getCurrentUser(token as string),
    enabled: Boolean(token),
  });

  useEffect(() => {
    if (!data) {
      return;
    }

    setUser({
      id: data.id,
      email: data.email,
      name: data.name,
    });
  }, [data, setUser]);

  if (isPending) {
    return <p>Загрузка...</p>;
  }

  if (isError || !data) {
    return <p>Не удалось загрузить профиль</p>;
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    navigate('/login', { replace: true });
  };

  return (
    <>
      <p>{data.name}</p>
      <button type="button" onClick={handleLogout}>
        Выйти
      </button>
    </>
  );
};
