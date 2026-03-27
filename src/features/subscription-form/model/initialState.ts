import type { WizardFormState } from './types';

export const initialState: WizardFormState = {
  step: 0,
  values: {
    email: '',
    isConfirmed: false,
  },
  errors: {},
  isSuccess: false,
};
