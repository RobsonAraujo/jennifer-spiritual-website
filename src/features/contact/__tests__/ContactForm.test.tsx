import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ContactForm } from '../components/ContactForm';

describe('ContactForm', () => {
  it('has labelled fields', () => {
    render(<ContactForm onNavigate={vi.fn()} />);
    expect(screen.getByLabelText('Your name')).toBeInTheDocument();
    expect(screen.getByLabelText('What brings you here?')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'How would you like to meet?' })).toBeInTheDocument();
  });

  it('shows errors and does not navigate when empty', async () => {
    const onNavigate = vi.fn();
    render(<ContactForm onNavigate={onNavigate} />);
    await userEvent.click(screen.getByRole('button', { name: /write the email/i }));

    expect(screen.getByText('Please add your name.')).toBeInTheDocument();
    expect(screen.getByText('Please write a few words.')).toBeInTheDocument();
    expect(screen.getByLabelText('Your name')).toHaveAttribute('aria-invalid', 'true');
    expect(onNavigate).not.toHaveBeenCalled();
  });

  it('opens the email app with the composed note', async () => {
    const onNavigate = vi.fn();
    render(<ContactForm onNavigate={onNavigate} />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Ana');
    await userEvent.click(screen.getByLabelText('Group circles'));
    await userEvent.type(
      screen.getByLabelText('What brings you here?'),
      'I am looking for a guide.',
    );
    await userEvent.click(screen.getByRole('button', { name: /write the email/i }));

    expect(onNavigate).toHaveBeenCalledTimes(1);
    const [url, target] = onNavigate.mock.calls[0] as [string, string];
    expect(target).toBe('self');
    expect(url).toMatch(/^mailto:jenniferoakessd@gmail\.com\?subject=/);
    expect(decodeURIComponent(url)).toContain("I'm interested in: Group circles");
  });

  it('can send the same note on WhatsApp in a new tab', async () => {
    const onNavigate = vi.fn();
    render(<ContactForm onNavigate={onNavigate} />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Ana');
    await userEvent.type(
      screen.getByLabelText('What brings you here?'),
      'I am looking for a guide.',
    );
    await userEvent.click(screen.getByRole('button', { name: /whatsapp instead/i }));

    const [url, target] = onNavigate.mock.calls[0] as [string, string];
    expect(target).toBe('blank');
    expect(url).toMatch(/^https:\/\/wa\.me\/19787616137\?text=/);
  });
});
