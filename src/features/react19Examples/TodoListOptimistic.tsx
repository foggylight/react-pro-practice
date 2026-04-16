import { useOptimistic, useState, useTransition } from 'react';

type Todo = {
  id: number;
  text: string;
};

type OptimisticTodo = Todo & {
  isOptimistic?: boolean;
};

export const TodoListOptimistic = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [value, setValue] = useState('');

  const [isPending, startTransition] = useTransition();

  const [optimisticTodos, addOptimisticTodo] = useOptimistic<OptimisticTodo[], OptimisticTodo>(
    todos,
    (currentTodos, newTodo) => [...currentTodos, newTodo]
  );

  const handleClick = async () => {
    const newTodo = {
      id: Date.now(),
      text: value,
    };

    startTransition(async () => {
      addOptimisticTodo({ ...newTodo, isOptimistic: true });

      await new Promise((resolve) => setTimeout(resolve, 1000));

      startTransition(() => {
        setTodos((prev) => [...prev, newTodo]);

        setValue('');
      });
    });
  };

  return (
    <div style={{ marginTop: '32px' }}>
      <p>TodoListOptimistic</p>
      <input value={value} onChange={({ target }) => setValue(target.value)} name="todo" />
      <button onClick={handleClick} disabled={!value || isPending}>
        Add
      </button>

      <ul>
        {optimisticTodos.map(({ id, text, isOptimistic }) => (
          <li key={id}>
            {text}
            {isOptimistic ? ' (saving...)' : ''}
          </li>
        ))}
      </ul>
    </div>
  );
};
