/** Builds one flowing line; each next line is offset to form a soft contour field. */
function contourPath(i: number): string {
  const y = 60 + i * 14;
  const lift = i * 6;
  return `M-40 ${y + 220}C220 ${y + 230 - lift} 380 ${y - 40} 620 ${y + 20}S980 ${y + 200 + lift} 1240 ${y + 120}S1500 ${y - 20} 1640 ${y + 40}`;
}

const LINES = Array.from({ length: 22 }, (_, i) => contourPath(i));

/**
 * Large, faint flowing lines used as a background watermark (like water contours).
 * Purely decorative.
 */
export function ContourLines({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 640"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden
      fill="none"
    >
      {LINES.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke="currentColor"
          strokeWidth={i % 4 === 0 ? 1.1 : 0.7}
          strokeDasharray={i % 5 === 2 ? '1 5' : undefined}
          opacity={0.35 + (i % 3) * 0.15}
        />
      ))}
    </svg>
  );
}
