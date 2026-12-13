import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { FaqList } from '../components/Faq';

const items = [
  { q: 'First question?', a: 'First answer.' },
  { q: 'Second question?', a: 'Second answer.' },
];

describe('FaqList', () => {
  it('starts collapsed with answers hidden', () => {
    render(<FaqList items={items} />);
    const button = screen.getByRole('button', { name: /first question/i });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('First answer.')).not.toBeVisible();
  });

  it('toggles an answer with click and keeps the region labelled', async () => {
    render(<FaqList items={items} />);
    const button = screen.getByRole('button', { name: /first question/i });
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    const region = screen.getByRole('region', { name: /first question/i });
    expect(region).toHaveTextContent('First answer.');
    expect(button).toHaveAttribute('aria-controls', region.id);

    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('works from the keyboard', async () => {
    render(<FaqList items={items} />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: /first question/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await userEvent.tab();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('button', { name: /second question/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });
});
