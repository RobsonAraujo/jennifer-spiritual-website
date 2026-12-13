import { LEAF_PATH, leavesAlong } from './leaves';

const reedLeaves = leavesAlong(
  [
    [430, 118],
    [436, 154],
    [446, 190],
    [458, 224],
  ],
  1.4,
);

/** Cream line drawing for the blue footer band: horizon, sun, water and reeds. */
export function FooterIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 360"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="250" cy="150" r="96" strokeDasharray="1 7" strokeWidth="2" opacity="0.6" />
      <circle cx="250" cy="150" r="58" strokeWidth="1.2" opacity="0.8" />
      <circle cx="250" cy="150" r="30" fill="currentColor" stroke="none" opacity="0.18" />
      <path d="M20 236C140 224 360 224 540 236" strokeWidth="1.4" />
      <path d="M60 262C170 252 350 252 500 262" strokeWidth="1.2" opacity="0.8" />
      <path d="M110 286C200 279 320 279 440 286" strokeWidth="1.1" opacity="0.6" />
      <path
        d="M170 308C230 303 300 303 380 308"
        strokeDasharray="1 6"
        strokeWidth="2"
        opacity="0.6"
      />
      <path d="M420 330C424 260 430 180 452 90" strokeWidth="1.4" />
      <path d="M470 332C468 280 474 220 492 168" strokeWidth="1.2" opacity="0.8" />
      {reedLeaves.map((leaf, i) => (
        <path
          key={i}
          d={LEAF_PATH}
          transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle}) scale(${leaf.scale})`}
          strokeWidth="0.9"
          opacity="0.85"
        />
      ))}
      <path d="M96 96q7-7 14 0q7-7 14 0" strokeWidth="1.3" opacity="0.8" />
      <path d="M128 70q5-5 10 0q5-5 10 0" strokeWidth="1.2" opacity="0.7" />
    </svg>
  );
}
