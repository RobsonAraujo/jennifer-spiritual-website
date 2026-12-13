import { describe, expect, it } from 'vitest';
import { photos } from '../photos';

describe('photos', () => {
  it.each(Object.entries(photos))('%s has a CDN path, alt text and a credit', (_, photo) => {
    expect(photo.path).toMatch(/^photo-[\w-]+$/);
    expect(photo.alt.length).toBeGreaterThan(10);
    expect(photo.credit.name.trim()).not.toBe('');
    expect(photo.credit.url).toMatch(/^https:\/\/unsplash\.com\/photos\//);
  });
});
