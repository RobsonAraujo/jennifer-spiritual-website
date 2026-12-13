import type { RefObject } from 'react';
import { gsap, SplitText, useGSAP } from './gsap';
import { MOTION_OK } from './queries';

/**
 * Scroll reveals inside `scope`:
 * - [data-reveal="lines"]: text rises line by line from a mask (SplitText).
 * - [data-reveal="fade"]: element fades and rises slightly.
 * With reduced motion nothing is touched, so content stays fully visible.
 */
export function useReveal(scope: RefObject<HTMLElement | null>): void {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const root = scope.current;
        if (!root) return;

        root.querySelectorAll<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 105,
                duration: 1,
                stagger: 0.09,
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              }),
          });
        });

        const fades = gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]', root);
        fades.forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 28,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope },
  );
}
