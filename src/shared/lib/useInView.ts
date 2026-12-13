import { useEffect, useState, type RefObject } from 'react';

/**
 * Becomes true once the element gets near the viewport, then stays true.
 * Used to load heavy embeds (Calendly) only when needed.
 */
export function useInView(ref: RefObject<Element | null>, rootMargin = '400px 0px'): boolean {
  const noObserver = typeof window === 'undefined' || !('IntersectionObserver' in window);
  const [inView, setInView] = useState(noObserver);

  useEffect(() => {
    if (inView || noObserver) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, inView, noObserver]);

  return inView;
}
