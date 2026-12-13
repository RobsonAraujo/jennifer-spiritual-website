import type { RefObject } from 'react';
import { gsap, useGSAP } from './gsap';
import { RICH_MOTION } from './queries';

/**
 * Layers marked [data-speed] inside `scope` drift at different speeds while the scope
 * scrolls past. Positive speed moves up faster than the page, negative lags behind.
 * Desktop with a mouse only; off for reduced motion and on phones (keeps mobile light).
 */
export function useParallax(scope: RefObject<HTMLElement | null>, distance = 120): void {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(RICH_MOTION, () => {
        const root = scope.current;
        if (!root) return;

        gsap.utils.toArray<HTMLElement>('[data-speed]', root).forEach((layer) => {
          const speed = Number(layer.dataset.speed ?? 0);
          gsap.to(layer, {
            y: -speed * distance,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope },
  );
}
