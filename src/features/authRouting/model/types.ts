export type User = {
  id: string;
  email: string;
  name: string;
};

export type AuthContextValue = {
  token: string | null;
  user: User | null;
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
};
