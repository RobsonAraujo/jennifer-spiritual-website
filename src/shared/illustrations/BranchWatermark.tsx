import { LEAF_PATH, leavesAlong } from './leaves';

interface Stem {
  d: string;
  leaves: Array<[number, number]>;
}

const stems: Stem[] = [
  {
    d: 'M300 640C296 520 300 420 290 330C280 240 240 170 180 110',
    leaves: [
      [292, 560],
      [294, 500],
      [296, 440],
      [292, 380],
      [282, 320],
      [264, 260],
      [240, 210],
      [212, 160],
      [186, 118],
    ],
  },
  {
    d: 'M292 400C330 330 380 280 450 240C500 212 540 190 570 150',
    leaves: [
      [330, 340],
      [370, 296],
      [410, 266],
      [452, 238],
      [494, 212],
      [532, 186],
      [562, 158],
    ],
  },
  {
    d: 'M286 300C250 250 200 220 130 210C90 204 60 190 36 170',
    leaves: [
      [248, 252],
      [210, 228],
      [168, 216],
      [124, 208],
      [84, 198],
      [50, 180],
    ],
  },
  {
    d: 'M296 480C350 450 410 440 470 430',
    leaves: [
      [340, 456],
      [388, 444],
      [436, 434],
    ],
  },
];

/** Big, faint leafy branch (tree-of-life feel) used as a background watermark. */
export function BranchWatermark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 640" className={className} aria-hidden fill="none">
      {stems.map((stem, s) => (
        <g key={s}>
          <path
            d={stem.d}
            stroke="currentColor"
            strokeWidth={s === 0 ? 3 : 2}
            strokeLinecap="round"
          />
          {leavesAlong(stem.leaves, s === 0 ? 2.1 : 1.7).map((leaf, i) => (
            <path
              key={i}
              d={LEAF_PATH}
              transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle}) scale(${leaf.scale})`}
              fill="currentColor"
              opacity={0.75}
            />
          ))}
        </g>
      ))}
      <path
        d="M470 110q10-10 20 0q10-10 20 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M512 74q7-7 14 0q7-7 14 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
