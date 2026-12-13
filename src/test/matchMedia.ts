type Listener = (event: MediaQueryListEvent) => void;

/**
 * Replaces window.matchMedia. A query matches when every "(feature: value)" part
 * is listed as true in `features` (so compound GSAP queries work too).
 */
export function mockMatchMedia(features: Record<string, boolean>) {
  const evaluate = (query: string) => {
    const parts = query.match(/\([^)]+\)/g) ?? [];
    return parts.length > 0 && parts.every((part) => features[part] === true);
  };

  window.matchMedia = (query: string): MediaQueryList => {
    const listeners = new Set<Listener>();
    return {
      matches: evaluate(query),
      media: query,
      onchange: null,
      addEventListener: (_: string, l: Listener) => listeners.add(l),
      removeEventListener: (_: string, l: Listener) => listeners.delete(l),
      addListener: (l: Listener) => listeners.add(l),
      removeListener: (l: Listener) => listeners.delete(l),
      dispatchEvent: () => true,
    } as unknown as MediaQueryList;
  };
}
