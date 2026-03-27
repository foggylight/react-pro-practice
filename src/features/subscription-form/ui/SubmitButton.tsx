import { useFormStatus } from 'react-dom';

import { Button } from 'shared/ui';

export const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'отправка...' : 'отправить'}
    </Button>
  );
};
