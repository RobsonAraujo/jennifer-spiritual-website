import { render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import { mockMatchMedia } from '@/test/matchMedia';
import { useReveal } from '../useReveal';

function Demo() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return (
    <div ref={ref}>
      <p data-reveal="fade">Fading paragraph</p>
    </div>
  );
}

describe('useReveal', () => {
  it('leaves content untouched and visible with reduced motion', () => {
    mockMatchMedia({ '(prefers-reduced-motion: reduce)': true });
    render(<Demo />);
    const el = screen.getByText('Fading paragraph');
    expect(el.style.opacity).toBe('');
    expect(el.style.visibility).toBe('');
  });

  it('prepares the fade-in when motion is allowed', () => {
    mockMatchMedia({ '(prefers-reduced-motion: no-preference)': true });
    render(<Demo />);
    const el = screen.getByText('Fading paragraph');
    // gsap.from() sets the starting state immediately (hidden, waiting for scroll)
    expect(el.style.opacity).toBe('0');
  });
});
