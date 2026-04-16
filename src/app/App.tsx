import {
  ActionStateWithReducer,
  FormWithAsyncSave,
  TodoListOptimistic,
} from 'features/react19Examples';

export const App = () => {
  return (
    <>
      <FormWithAsyncSave />
      <TodoListOptimistic />
      <ActionStateWithReducer />
    </>
  );
};
