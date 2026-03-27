import type z from 'zod';

import type { regFormSchema } from './validator';

export type RegFormValues = z.infer<typeof regFormSchema>;
