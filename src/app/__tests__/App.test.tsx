import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('App', () => {
  it('renders every section in order with its anchor', () => {
    const { container } = render(<App />);
    const ids = Array.from(container.querySelectorAll('main > section[id]')).map((s) => s.id);
    expect(ids).toEqual([
      'top',
      'direction',
      'offerings',
      'pause',
      'sessions',
      'about',
      'book',
      'contact',
      'faq',
    ]);
  });

  it('puts the quick-access strip right after the hero', () => {
    const { container } = render(<App />);
    const hero = container.querySelector('#top');
    expect(hero?.nextElementSibling?.getAttribute('aria-label')).toBe('Ways to begin');
  });

  it('credits the hero video and the CC BY music in the footer', () => {
    render(<App />);
    const footer = screen.getByRole('contentinfo');
    expect(footer.querySelector('a[href*="pexels.com/video/"]')).not.toBeNull();
    expect(footer.querySelector('a[href*="creativecommons.org/licenses/by/3.0"]')).not.toBeNull();
  });

  it('credits every photographer in the footer', () => {
    render(<App />);
    const footer = screen.getByRole('contentinfo');
    expect(
      footer.querySelectorAll('a[href^="https://unsplash.com/photos/"]').length,
    ).toBeGreaterThan(0);
  });

  it('has exactly one h1', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('points every WhatsApp link to wa.me with the right number', () => {
    render(<App />);
    const wa = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href')?.startsWith('https://wa.me/'));
    expect(wa.length).toBeGreaterThan(2);
    wa.forEach((a) => expect(a.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/19787616137/));
  });

  it('opens and closes the mobile menu', async () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });
});
