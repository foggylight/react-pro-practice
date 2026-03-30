import { useMutation } from '@tanstack/react-query';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { logIn } from 'shared/api';
import type { LoginPayload } from 'shared/model';

import { useAuth } from './useAuth';
import { loginSchema } from './model';
import styles from './LoginPage.module.css';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { setToken } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: zodResolver(loginSchema),
  });

  const { mutateAsync, isPending, isError } = useMutation({
    mutationFn: logIn,
  });

  const onSubmit = async (formValues: LoginPayload) => {
    try {
      const { accessToken } = await mutateAsync(formValues);

      localStorage.setItem('token', accessToken);

      setToken(accessToken);

      navigate('/profile', { replace: true });
    } catch {
      return;
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <label className={styles.field}>
        <span>email</span>
        <input className={styles.input} {...register('email')} disabled={isPending} />
        {errors.email && <p className={styles.error}>{errors.email.message}</p>}
      </label>
      <label className={styles.field}>
        <span>пароль</span>
        <input
          className={styles.input}
          type="password"
          {...register('password')}
          disabled={isPending}
        />
        {errors.password && <p className={styles.error}>{errors.password.message}</p>}
      </label>
      <button className={styles.button} type="submit" disabled={isPending}>
        Войти
      </button>
      {isError && <p className={styles.error}>Произошла ошибка при попытке авторизации</p>}
    </form>
  );
};
