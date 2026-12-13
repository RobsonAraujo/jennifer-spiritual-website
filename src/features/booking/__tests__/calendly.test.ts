import { describe, expect, it } from 'vitest';
import { buildCalendlyEmbedUrl, isValidCalendlyUrl } from '../lib/calendly';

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
