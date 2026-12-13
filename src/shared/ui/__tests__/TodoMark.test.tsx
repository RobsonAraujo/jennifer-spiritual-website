import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TodoMark } from '../TodoMark';
import { ValueOrTodo } from '../ValueOrTodo';

describe('TodoMark', () => {
  it('renders the [A PREENCHER] marker with what is missing', () => {
    render(<TodoMark what="price" />);
    const mark = screen.getByText('[A PREENCHER: price]');
    expect(mark.tagName).toBe('MARK');
    expect(mark).toHaveClass('todo-mark');
  });

  it('renders a bare marker without a label', () => {
    render(<TodoMark />);
    expect(screen.getByText('[A PREENCHER]')).toBeInTheDocument();
  });
});

describe('ValueOrTodo', () => {
  it('shows the real value when provided', () => {
    render(<ValueOrTodo value="$100" what="price" />);
    expect(screen.getByText('$100')).toBeInTheDocument();
    expect(screen.queryByText(/A PREENCHER/)).not.toBeInTheDocument();
  });

  it('falls back to the marker when the value is missing', () => {
    render(<ValueOrTodo value={null} what="length" />);
    expect(screen.getByText('[A PREENCHER: length]')).toBeInTheDocument();
  });
});
