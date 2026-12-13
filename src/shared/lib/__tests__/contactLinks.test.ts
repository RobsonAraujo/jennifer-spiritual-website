import { describe, expect, it } from 'vitest';
import {
  buildMailtoUrl,
  buildSmsUrl,
  buildWhatsAppUrl,
  normalizePhoneDigits,
} from '../contactLinks';

describe('normalizePhoneDigits', () => {
  it('keeps only digits from a formatted number', () => {
    expect(normalizePhoneDigits('+1 (978) 761-6137')).toBe('19787616137');
  });
});

describe('buildWhatsAppUrl', () => {
  it('uses wa.me with digits only', () => {
    expect(buildWhatsAppUrl('+1 (978) 761-6137')).toBe('https://wa.me/19787616137');
  });

  it('encodes the prefilled message', () => {
    expect(buildWhatsAppUrl('+19787616137', "Hi Jennifer, I'd like a session & more")).toBe(
      "https://wa.me/19787616137?text=Hi%20Jennifer%2C%20I'd%20like%20a%20session%20%26%20more",
    );
  });

  it('ignores a blank message', () => {
    expect(buildWhatsAppUrl('+19787616137', '   ')).toBe('https://wa.me/19787616137');
  });
});

describe('buildSmsUrl', () => {
  it('builds a cross-platform sms link with body', () => {
    expect(buildSmsUrl('+1 978 761 6137', 'Hello there')).toBe(
      'sms:+19787616137?&body=Hello%20there',
    );
  });

  it('builds a plain sms link without body', () => {
    expect(buildSmsUrl('+19787616137')).toBe('sms:+19787616137');
  });
});

describe('buildMailtoUrl', () => {
  it('encodes subject and body with %20 (not +)', () => {
    expect(
      buildMailtoUrl({
        to: 'jennifer@example.com',
        subject: 'A first note',
        body: 'Line 1\nLine 2',
      }),
    ).toBe('mailto:jennifer@example.com?subject=A%20first%20note&body=Line%201%0ALine%202');
  });

  it('returns a bare mailto when there is nothing else', () => {
    expect(buildMailtoUrl({ to: 'jennifer@example.com' })).toBe('mailto:jennifer@example.com');
  });
});
