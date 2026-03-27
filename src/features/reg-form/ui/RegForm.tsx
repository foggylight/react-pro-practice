import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';

import { Button } from 'shared/ui';

import { initialValues, regFormSchema, type RegFormValues } from '../model';
import styles from './RegForm.module.css';

export const RegForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegFormValues>({
    resolver: zodResolver(regFormSchema),
    defaultValues: initialValues,
    mode: 'onChange',
  });

  const {
    fields: links,
    append: appendLink,
    remove: removeLink,
  } = useFieldArray({
    control,
    name: 'socialLinks',
  });

  const onSubmit = handleSubmit(() => {
    setIsSubmitted(true);
  });

  return (
    <div>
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

        <div className={styles.field}>
          <span className={styles.label}>Социальные ссылки</span>

          {links.map((field, index) => (
            <div key={field.id} className={styles.linkField}>
              <div>
                <input
                  className={`${styles.input} ${
                    errors.socialLinks?.[index]?.url ? styles.inputError : ''
                  }`}
                  {...register(`socialLinks.${index}.url`)}
                />
                <Button className={styles.deleteButton} onClick={() => removeLink(index)}>
                  Удалить
                </Button>
              </div>

              {errors.socialLinks?.[index]?.url && (
                <span className={styles.errorMessage}>
                  {errors.socialLinks[index]?.url?.message}
                </span>
              )}
            </div>
          ))}
          {errors.socialLinks?.root && (
            <span className={styles.errorMessage}>{errors.socialLinks.root.message}</span>
          )}

          <Button onClick={() => appendLink({ url: '' })}>Добавить ссылку</Button>
        </div>

        <Button className={styles.submitButton} type="submit" disabled={isSubmitting}>
          Отправить
        </Button>
      </form>
    </div>
  );
};
