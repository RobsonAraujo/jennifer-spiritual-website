import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { siteConfig } from '@/config/site.config';
import { contact } from '@/content/en';
import { Contact } from '../components/Contact';

describe('Contact', () => {
  it('offers every channel as a link with a copy button beside it', () => {
    render(<Contact />);
    expect(screen.getByRole('link', { name: new RegExp(siteConfig.email) })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:'),
    );
    expect(screen.getAllByRole('button', { name: contact.copy.phone })).toHaveLength(2);
    expect(screen.getByRole('button', { name: contact.copy.email })).toBeInTheDocument();
  });

  it('shows the form only when it is switched on in the site config', () => {
    render(<Contact />);
    const form = screen.queryByRole('form', { name: 'Contact form' });
    expect(Boolean(form)).toBe(siteConfig.contactFormEnabled);
  });
});
