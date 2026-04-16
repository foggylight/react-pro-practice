import { startTransition, useActionState, useEffect, useRef } from 'react';

type SaveState = {
  status: 'idle' | 'success';
};

const initialState: SaveState = {
  status: 'idle',
};

export const FormWithAsyncSave = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction, isPending] = useActionState(
    async (_prev: SaveState, formData: FormData | null): Promise<SaveState> => {
      if (formData === null) {
        return initialState;
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));

      return { status: 'success' };
    },
    initialState
  );

  useEffect(() => {
    if (state.status !== 'success') {
      return;
    }

    // ручной сброс полей формы, так как если сразу делать сброс
    // через initialState внутри submit-функции,
    // не сможем обработать состояние success
    formRef.current?.reset();

    const t = setTimeout(() => {
      startTransition(() => {
        formAction(null);
      });
    }, 1000);

    return () => clearTimeout(t);
  }, [state.status, formAction]);

  const buttonText = isPending ? 'Saving...' : state.status === 'success' ? 'Saved!' : 'Save';

  return (
    <form ref={formRef} action={formAction}>
      <p>FormWithAsyncSave</p>
      <input />
      <button type="submit" disabled={isPending}>
        {buttonText}
      </button>
    </form>
  );
};
