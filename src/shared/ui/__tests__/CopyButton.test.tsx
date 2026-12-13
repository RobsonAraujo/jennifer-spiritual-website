import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CopyButton } from '../CopyButton';

describe('CopyButton', () => {
  afterEach(() => vi.restoreAllMocks());

  it('copies the value and confirms it briefly', async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    render(
      <CopyButton value="hello@example.com" label="Copy email address" copiedLabel="Copied" />,
    );

    expect(screen.getByRole('status')).toHaveTextContent('');
    await user.click(screen.getByRole('button', { name: 'Copy email address' }));
    expect(writeText).toHaveBeenCalledWith('hello@example.com');
    expect(await screen.findByText('Copied')).toBeInTheDocument();
  });

  it('says nothing when copying fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('blocked'));
    document.execCommand = vi.fn(() => false);
    render(<CopyButton value="x" label="Copy phone number" copiedLabel="Copied" />);
    await user.click(screen.getByRole('button', { name: 'Copy phone number' }));
    await act(async () => {});
    expect(screen.getByRole('status')).toHaveTextContent('');
  });
});
