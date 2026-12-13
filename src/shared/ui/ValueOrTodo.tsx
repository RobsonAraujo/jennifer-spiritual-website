import { TodoMark } from './TodoMark';

interface ValueOrTodoProps {
  value: string | null | undefined;
  what: string;
}

/** Renders the real value when it exists, otherwise a visible [A PREENCHER] marker. */
export function ValueOrTodo({ value, what }: ValueOrTodoProps) {
  return value ? <>{value}</> : <TodoMark what={what} />;
}
