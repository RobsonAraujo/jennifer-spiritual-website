import type { RefObject } from 'react';
import { gsap, useGSAP } from './gsap';
import { RICH_MOTION } from './queries';

/**
 * The element leans gently toward the cursor and settles back on leave.
 * Only for mouse users with motion allowed; touch devices get a plain button.
 */
export function useMagnetic(target: RefObject<HTMLElement | null>, strength = 0.35): void {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(RICH_MOTION, () => {
        const el = target.current;
        if (!el) return;

        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });

        const onMove = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          xTo((event.clientX - (rect.left + rect.width / 2)) * strength);
          yTo((event.clientY - (rect.top + rect.height / 2)) * strength);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        return () => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: target },
  );
}
