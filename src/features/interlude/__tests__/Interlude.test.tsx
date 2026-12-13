import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { interlude } from '@/content/en';
import { Interlude } from '../components/Interlude';

describe('Interlude', () => {
  it('is a labelled region with its line of text', () => {
    render(<Interlude />);
    expect(screen.getByRole('region', { name: interlude.label })).toBeInTheDocument();
    expect(screen.getByText(interlude.heading.accent)).toBeInTheDocument();
  });

  it('uses the photo as decoration only (the text carries the meaning)', () => {
    const { container } = render(<Interlude />);
    const img = container.querySelector('img');
    expect(img).not.toBeNull();
    expect(img).toHaveAttribute('alt', '');
  });
});
