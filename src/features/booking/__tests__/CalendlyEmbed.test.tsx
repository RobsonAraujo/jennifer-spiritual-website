import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CalendlyEmbed } from '../components/CalendlyEmbed';

const WA = 'https://wa.me/19787616137';

describe('CalendlyEmbed', () => {
  it('shows a visible [A PREENCHER] placeholder and a WhatsApp fallback without a URL', () => {
    render(<CalendlyEmbed url={null} whatsappHref={WA} />);
    expect(screen.getByTestId('calendly-placeholder')).toBeInTheDocument();
    expect(screen.getByText(/\[A PREENCHER: Calendly link/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /whatsapp/i })).toHaveAttribute('href', WA);
    expect(screen.queryByTitle('Booking calendar')).not.toBeInTheDocument();
  });

  it('waits until the section is near before loading the iframe', () => {
    let trigger: (entries: Array<{ isIntersecting: boolean }>) => void = () => {};
    class ControlledObserver {
      constructor(cb: typeof trigger) {
        trigger = cb;
      }
      observe() {}
      disconnect() {}
    }
    Object.assign(window, { IntersectionObserver: ControlledObserver });

    render(<CalendlyEmbed url="https://calendly.com/jennifer/free-session" whatsappHref={WA} />);
    expect(screen.queryByTitle('Booking calendar')).not.toBeInTheDocument();
    expect(screen.getByText('Loading calendar…')).toBeInTheDocument();

    act(() => trigger([{ isIntersecting: true }]));

    const iframe = screen.getByTitle('Booking calendar');
    expect(iframe.getAttribute('src')).toContain('https://calendly.com/jennifer/free-session');
    expect(iframe.getAttribute('src')).toContain('embed_type=Inline');
    expect(screen.getByRole('link', { name: /new tab/i })).toHaveAttribute(
      'href',
      'https://calendly.com/jennifer/free-session',
    );
  });

  it('grows the frame to the height Calendly reports, so nothing scrolls inside it', () => {
    let trigger: (entries: Array<{ isIntersecting: boolean }>) => void = () => {};
    class ControlledObserver {
      constructor(cb: typeof trigger) {
        trigger = cb;
      }
      observe() {}
      disconnect() {}
    }
    Object.assign(window, { IntersectionObserver: ControlledObserver });

    render(<CalendlyEmbed url="https://calendly.com/jennifer/free-session" whatsappHref={WA} />);
    act(() => trigger([{ isIntersecting: true }]));
    const iframe = screen.getByTitle('Booking calendar') as HTMLIFrameElement;
    const frame = screen.getByTestId('calendly-frame');

    const post = (origin: string, source: MessageEventSource | null) =>
      act(() => {
        window.dispatchEvent(
          new MessageEvent('message', {
            origin,
            source,
            data: { event: 'calendly.page_height', payload: { height: '1100px' } },
          }),
        );
      });

    post('https://calendly.com', null);
    expect(frame.style.height).toBe('');
    post('https://calendly.com', iframe.contentWindow);
    expect(frame.style.height).toBe('1100px');
  });
});
