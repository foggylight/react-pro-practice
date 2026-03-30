import { useNavigate } from 'react-router-dom';

import { useAuth } from './useAuth';

export const PublicPage = () => {
  const navigate = useNavigate();
  const { token } = useAuth();

  return (
    <>
      <p>Public page</p>
      {token ? (
        <button type="button" onClick={() => navigate('/profile')}>
          Profile
        </button>
      ) : (
        <button type="button" onClick={() => navigate('/login')}>
          Login
        </button>
      )}
    </>
  );
};
