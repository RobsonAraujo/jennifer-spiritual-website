import type { RefObject } from 'react';
import { gsap, useGSAP } from './gsap';
import { RICH_MOTION } from './queries';

/**
 * Depth while scrolling a section (desktop with mouse, motion allowed):
 * - [data-depth-img]: photo drifts inside its overflow-hidden frame.
 * - [data-drift]: background watermark moves at its own slower speed.
 */
export function useScrollDepth(scope: RefObject<HTMLElement | null>): void {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(RICH_MOTION, () => {
        const root = scope.current;
        if (!root) return;

        gsap.utils.toArray<HTMLElement>('[data-depth-img]', root).forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -7, scale: 1.16 },
            {
              yPercent: 7,
              scale: 1.16,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement ?? img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-drift]', root).forEach((el) => {
          const amount = Number(el.dataset.drift || 80);
          gsap.fromTo(
            el,
            { y: amount },
            {
              y: -amount,
              ease: 'none',
              scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope },
  );
}
