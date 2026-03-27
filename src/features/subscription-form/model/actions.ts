import { emailPattern } from './constants';
import type { WizardFormState } from './types';

export const confirmSubscriptionAction = async (
  previousState: WizardFormState,
  formData: FormData
): Promise<WizardFormState> => {
  const buttonAction = formData.get('action');
  const { step, values } = previousState;
  const email = formData.get('email') ? String(formData.get('email')).trim() : values.email;
  const isEmailValid = emailPattern.test(email);
  const isConfirmed = formData.get('isConfirmed') === 'on';
  const newState = {
    ...previousState,
    values: {
      email,
      isConfirmed,
    },
  };

  if (buttonAction === 'BACK') {
    return {
      ...newState,
      step: step - 1,
      errors: {},
    };
  }

  const isFormValid = step === 1 && isEmailValid && isConfirmed;

  if (isFormValid) {
    await new Promise((res) => setTimeout(res, 1000));

    return {
      ...newState,
      isSuccess: true,
    };
  }

  if (!isEmailValid) {
    return {
      ...newState,
      errors: { email: 'некорректный email' },
    };
  }

  if (step === 1 && !isConfirmed) {
    return {
      ...newState,
      errors: { isConfirmed: 'подтвердите подписку' },
    };
  }

  return {
    ...newState,
    step: step + 1,
    errors: {},
  };
};
