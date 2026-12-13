import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { sessionFlow } from '@/content/en';
import { SessionFlow } from '../components/SessionFlow';

describe('SessionFlow', () => {
  it('lists every step in order', () => {
    render(<SessionFlow />);
    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(sessionFlow.steps.map((s) => s.title));
  });

  it('has one decorative photo per step, with only the first one showing without motion', () => {
    const { container } = render(<SessionFlow />);
    const frames = container.querySelectorAll('[data-step-photo]');
    expect(frames).toHaveLength(sessionFlow.steps.length);
    frames.forEach((frame, i) => {
      expect(frame.querySelector('img')).toHaveAttribute('alt', '');
      expect(frame.classList.contains('opacity-0')).toBe(i > 0);
    });
  });
});
