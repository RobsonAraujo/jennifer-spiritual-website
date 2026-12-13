import { describe, expect, it } from 'vitest';
import * as content from '../en';

const allCopy = JSON.stringify(content);

describe('content (en)', () => {
  it('contains no hard-coded prices (they belong in site.config)', () => {
    expect(allCopy).not.toMatch(/[$€£]\s?\d/);
  });

  it('contains no invented social proof', () => {
    expect(allCopy).not.toMatch(/testimonial|review|award|\d+\+?\s?(clients|years|people)/i);
  });

  it('contains no phone numbers or emails (they belong in site.config)', () => {
    expect(allCopy).not.toMatch(/\d{3}[\s.-]?\d{4}/);
    expect(allCopy).not.toMatch(/@[a-z]+\.[a-z]{2,}/i);
  });

  it('uses the Portuguese placeholder only through TodoMark, never inline', () => {
    expect(allCopy).not.toContain('A PREENCHER');
  });
});
