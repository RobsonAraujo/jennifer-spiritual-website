export const TODO_LABEL = 'A PREENCHER';

interface TodoMarkProps {
  /** What is missing, e.g. "price". Shown after the marker. */
  what?: string;
  className?: string;
}

/** A loud placeholder for real information that has not been provided yet. */
export function TodoMark({ what, className }: TodoMarkProps) {
  return (
    <mark className={['todo-mark', className].filter(Boolean).join(' ')} data-todo>
      [{TODO_LABEL}
      {what ? `: ${what}` : ''}]
    </mark>
  );
}
