import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { mockMatchMedia } from './matchMedia';

class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// Default: the visitor prefers reduced motion, so GSAP stays idle in unit tests.
// Installed at load time too, because ScrollTrigger calls matchMedia when it registers.
const reduced = { '(prefers-reduced-motion: reduce)': true };
mockMatchMedia(reduced);

beforeEach(() => {
  mockMatchMedia(reduced);
  Object.assign(window, {
    IntersectionObserver: IntersectionObserverStub,
    ResizeObserver: ResizeObserverStub,
  });
  window.scrollTo = () => {};
});

afterEach(() => {
  cleanup();
});
