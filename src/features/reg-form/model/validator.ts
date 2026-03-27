import z from 'zod';

export const regFormSchema = z
  .object({
    username: z
      .string()
      .min(1, 'Введите имя пользователя')
      .min(3, 'Имя пользователя должно содержать минимум 3 символа'),
    email: z
      .string()
      .min(1, 'Введите email')
      .refine((value) => value.includes('@'), 'Email должен содержать @'),
    password: z.string().min(8, 'Пароль должен содержать минимум 8 символов'),
    confirmPassword: z.string().min(1, 'Подтвердите пароль'),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  });
