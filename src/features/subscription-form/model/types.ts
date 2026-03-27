export type FormValues = {
  email: string;
  isConfirmed: boolean;
};

export type WizardFormState = {
  step: number;
  values: FormValues;
  errors: Partial<Record<keyof FormValues, string>>;
  isSuccess: boolean;
};
