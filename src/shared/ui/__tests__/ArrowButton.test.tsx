import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ArrowButton } from '../ArrowButton';

describe('ArrowButton', () => {
  it('is an accessible link named by its label', () => {
    render(<ArrowButton href="#book" label="Book the free session" />);
    const link = screen.getByRole('link', { name: 'Book the free session' });
    expect(link).toHaveAttribute('href', '#book');
    expect(link).not.toHaveAttribute('target');
  });

  it('opens external links in a new tab safely', () => {
    render(<ArrowButton href="https://wa.me/19787616137" label="WhatsApp" />);
    const link = screen.getByRole('link', { name: 'WhatsApp' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
