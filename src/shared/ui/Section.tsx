import { useRef, type ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import { useReveal, useScrollDepth } from '@/shared/motion';

interface SectionProps {
  id: string;
  labelledBy?: string;
  className?: string;
  /** Background layer (gradients, watermark illustrations) drawn behind the content. */
  decor?: ReactNode;
  children: ReactNode;
}

/** Page band: spacing, anchor id, background layer, scroll reveals and depth. */
export function Section({ id, labelledBy, className, decor, children }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  useScrollDepth(ref);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={cn('relative isolate overflow-clip py-24 md:py-36', className)}
    >
      {decor ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {decor}
        </div>
      ) : null}
      <div className="mx-auto w-full max-w-6xl px-5 md:px-10">{children}</div>
    </section>
  );
}
