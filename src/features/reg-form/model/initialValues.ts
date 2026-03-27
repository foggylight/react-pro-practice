import type { RegFormValues } from './types';

export const initialValues: RegFormValues = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  socialLinks: [{ url: '' }],
};
