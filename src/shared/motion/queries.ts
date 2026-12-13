/** Media queries shared by every animation (used with gsap.matchMedia). */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
/** Parallax, magnetic buttons and pinning only where they help: mouse + wider screens. */
export const RICH_MOTION = `${MOTION_OK} and (pointer: fine) and (min-width: 768px)`;
