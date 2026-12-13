import { describe, expect, it } from 'vitest';
import { UNSPLASH_WIDTHS, unsplashSrcSet, unsplashUrl } from '../unsplash';

describe('unsplash', () => {
  it('builds a sized, compressed CDN url', () => {
    expect(unsplashUrl('photo-123', 768)).toBe(
      'https://images.unsplash.com/photo-123?w=768&q=70&auto=format&fit=crop',
    );
    expect(unsplashUrl('photo-123', 480, 50)).toContain('q=50');
  });

  it('lists one candidate per width so phones get small files', () => {
    const set = unsplashSrcSet('photo-123').split(', ');
    expect(set).toHaveLength(UNSPLASH_WIDTHS.length);
    expect(set[0]).toBe(`${unsplashUrl('photo-123', 480)} 480w`);
    expect(set.at(-1)).toMatch(/ 1920w$/);
  });
});
