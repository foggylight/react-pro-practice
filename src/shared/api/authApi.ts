import ky from 'ky';

import type { CurrentUserResponse, LoginPayload, LoginResponse } from '../model';

export const logIn = (payload: LoginPayload) => {
  return ky
    .post('https://api.v2.react-learning.ru/auth/login', {
      json: payload,
    })
    .json<LoginResponse>();
};

export const getCurrentUser = (token: string) => {
  return ky
    .get('https://api.v2.react-learning.ru/users/me', {
      headers: {
        authorization: token,
      },
    })
    .json<CurrentUserResponse>();
};
