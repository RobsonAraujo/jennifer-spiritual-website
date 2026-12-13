import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { mockMatchMedia } from '@/test/matchMedia';
import { useReducedMotion } from '../useReducedMotion';

describe('useReducedMotion', () => {
  it('is true when the OS asks for reduced motion', () => {
    mockMatchMedia({ '(prefers-reduced-motion: reduce)': true });
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(true);
  });

  it('is false when motion is fine', () => {
    mockMatchMedia({ '(prefers-reduced-motion: no-preference)': true });
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);
  });
});
