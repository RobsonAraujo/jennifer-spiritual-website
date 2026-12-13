import { describe, expect, it } from 'vitest';
import { buildCalendlyEmbedUrl, isValidCalendlyUrl, readCalendlyHeight } from '../lib/calendly';

describe('isValidCalendlyUrl', () => {
  it('accepts https calendly links', () => {
    expect(isValidCalendlyUrl('https://calendly.com/jennifer/free-session')).toBe(true);
  });

  it.each([null, '', 'not a url', 'http://calendly.com/jennifer', 'https://evil.com/calendly.com'])(
    'rejects %s',
    (url) => {
      expect(isValidCalendlyUrl(url)).toBe(false);
    },
  );
});

describe('buildCalendlyEmbedUrl', () => {
  it('adds inline embed params and brand colours', () => {
    const url = new URL(
      buildCalendlyEmbedUrl(
        'https://calendly.com/jennifer/free-session?month=2027-01',
        'example.com',
      ),
    );
    expect(url.searchParams.get('embed_type')).toBe('Inline');
    expect(url.searchParams.get('embed_domain')).toBe('example.com');
    expect(url.searchParams.get('primary_color')).toBe('2e5170');
    expect(url.searchParams.get('month')).toBe('2027-01');
  });
});

describe('readCalendlyHeight', () => {
  const msg = (height: string) => ({ event: 'calendly.page_height', payload: { height } });

  it('reads the height Calendly reports', () => {
    expect(readCalendlyHeight('https://calendly.com', msg('832px'))).toBe(832);
    expect(readCalendlyHeight('https://calendly.com', msg('1040.5px'))).toBe(1041);
  });

  it('ignores loading blips, other events and other origins', () => {
    expect(readCalendlyHeight('https://calendly.com', msg('26px'))).toBeNull();
    expect(
      readCalendlyHeight('https://calendly.com', { event: 'calendly.event_type_viewed' }),
    ).toBeNull();
    expect(readCalendlyHeight('https://evil.example', msg('900px'))).toBeNull();
    expect(readCalendlyHeight('https://calendly.com', 'calendly.page_height')).toBeNull();
  });
});
