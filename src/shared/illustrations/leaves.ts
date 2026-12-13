/** Leaf shape (24 units long) pointing right from the origin. */
export const LEAF_PATH = 'M0 0C5-7 16-8 24 0C16 8 5 7 0 0Z';

export interface LeafPlacement {
  x: number;
  y: number;
  angle: number;
  scale: number;
}

/**
 * Leaves alternating left/right along a mostly vertical stem described by points.
 * Deterministic, so server/client and snapshots always match.
 */
export function leavesAlong(points: Array<[number, number]>, baseScale = 1): LeafPlacement[] {
  return points.map(([x, y], i) => {
    const side = i % 2 === 0 ? 1 : -1;
    return {
      x,
      y,
      angle: side === 1 ? 35 + (i % 3) * 8 : 145 - (i % 3) * 8,
      scale: baseScale * (0.75 + ((i * 37) % 30) / 100),
    };
  });
}
