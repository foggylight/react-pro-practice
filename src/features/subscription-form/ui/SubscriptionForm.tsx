import { useActionState } from 'react';

import { Button } from 'shared/ui';

import { confirmSubscriptionAction, initialState } from '../model';

import { SubmitButton } from './SubmitButton';
import styles from './SubscriptionForm.module.css';

export const SubscriptionForm = () => {
  const [state, formAction] = useActionState(confirmSubscriptionAction, initialState);
  const { step, errors, values, isSuccess } = state;

  return isSuccess ? (
    <div className={styles.success}>данные отправлены</div>
  ) : (
    <form action={formAction} className={styles.form}>
      <div>
        {step === 0 && (
          <div>
            <label>
              <span>email</span>
              <input
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                type="text"
                name="email"
                defaultValue={values.email}
              />
            </label>
            {errors.email && <div className={styles.errorMessage}>{errors.email}</div>}
          </div>
        )}

        {step === 1 && (
          <div>
            <label>
              <input
                className={styles.checkbox}
                type="checkbox"
                name="isConfirmed"
                defaultChecked={values.isConfirmed}
              />
              <span>подтвердить подписку</span>
            </label>
            {errors.isConfirmed && <div className={styles.errorMessage}>{errors.isConfirmed}</div>}
          </div>
        )}
      </div>

      <div className={styles.actions}>
        <Button type="submit" name="action" value="BACK" disabled={step === 0}>
          назад
        </Button>
        {step === 1 ? (
          <SubmitButton />
        ) : (
          <Button type="submit" name="action" value="NEXT">
            далее
          </Button>
        )}
      </div>
    </form>
  );
};
