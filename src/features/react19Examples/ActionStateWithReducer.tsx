import { useActionState, useEffect, useRef, startTransition, useState } from 'react';

type FormState = {
  dirty: boolean;
  submitting: boolean;
  success: boolean;
  values?: { title: string; description: string };
};

type FormActionType = 'DIRTY' | 'SUBMIT' | 'SUCCESS' | 'RESET';

type ReducerAction = {
  type: FormActionType;
  values?: { title: string; description: string };
};

const initialState: FormState = {
  dirty: false,
  submitting: false,
  success: false,
};

const reducer = (state: FormState, action: ReducerAction): FormState => {
  switch (action.type) {
    case 'DIRTY':
      return {
        ...state,
        dirty: true,
        success: false,
      };
    case 'SUBMIT':
      return {
        ...state,
        dirty: false,
        submitting: true,
        success: false,
        values: action.values,
      };
    case 'SUCCESS':
      return {
        dirty: false,
        submitting: false,
        success: true,
        values: action.values,
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

export const ActionStateWithReducer = () => {
  const [savedData, setSavedData] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction] = useActionState(
    async (
      prevState: FormState,
      formData: { data?: FormData; actionType: FormActionType }
    ): Promise<FormState> => {
      if (formData.actionType === 'SUBMIT' && formData.data) {
        const title = formData.data.get('title') as string;
        const description = formData.data.get('description') as string;

        return reducer(prevState, { type: 'SUBMIT', values: { title, description } });
      }

      return reducer(prevState, { type: formData.actionType });
    },
    initialState
  );

  useEffect(() => {
    if (!state.submitting || !state.values) {
      return;
    }

    const t = setTimeout(() => {
      startTransition(() => {
        const { title, description } = state.values || {};
        formAction({ ...state, actionType: 'SUCCESS' });
        setSavedData(`title: ${title}, description: ${description}`);
      });
    }, 1000);

    return () => clearTimeout(t);
  }, [state, formAction]);

  useEffect(() => {
    if (!state.success) {
      return;
    }

    formRef.current?.reset();

    const t = setTimeout(() => {
      startTransition(() => {
        formAction({ actionType: 'RESET' });
      });
    }, 1000);

    return () => clearTimeout(t);
  }, [state.success, formAction]);

  const handleChange = () => {
    startTransition(() => {
      formAction({ actionType: 'DIRTY' });
    });
  };

  const buttonText = state.submitting ? 'Saving...' : state.success ? 'Saved!' : 'Save';

  return (
    <>
      <form
        ref={formRef}
        action={(data) => formAction({ data, actionType: 'SUBMIT' })}
        onChange={handleChange}
        style={{ marginTop: '32px' }}
      >
        <p>ActionStateWithReducer</p>
        <input name="title" />
        <input name="description" />
        <button type="submit" disabled={!state.dirty}>
          {buttonText}
        </button>
      </form>
      {savedData && <p>{savedData}</p>}
    </>
  );
};
