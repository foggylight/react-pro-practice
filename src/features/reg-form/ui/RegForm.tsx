import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Button } from 'shared/ui';

import { initialValues, regFormSchema, type RegFormValues } from '../model';
import styles from './RegForm.module.css';

export const RegForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegFormValues>({
    resolver: zodResolver(regFormSchema),
    defaultValues: initialValues,
    mode: 'onChange',
  });

  const onSubmit = handleSubmit(() => {
    setIsSubmitted(true);
  });

  return (
    <div className={styles.container}>
      {isSubmitted && <div className={styles.success}>Форма успешно отправлена</div>}

      <form onSubmit={onSubmit} noValidate>
        <label className={styles.field}>
          <span className={styles.label}>Имя пользователя</span>
          <input
            className={`${styles.input} ${errors.username ? styles.inputError : ''}`}
            {...register('username')}
          />
          {errors.username && (
            <span className={styles.errorMessage}>{errors.username.message}</span>
          )}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Email</span>
          <input
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            {...register('email')}
          />
          {errors.email && <span className={styles.errorMessage}>{errors.email.message}</span>}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Пароль</span>
          <input
            className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
            {...register('password')}
          />
          {errors.password && (
            <span className={styles.errorMessage}>{errors.password.message}</span>
          )}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Подтверждение пароля</span>
          <input
            className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && (
            <span className={styles.errorMessage}>{errors.confirmPassword.message}</span>
          )}
        </label>

        <Button type="submit" disabled={isSubmitting}>
          Отправить
        </Button>
      </form>
    </div>
  );
};
