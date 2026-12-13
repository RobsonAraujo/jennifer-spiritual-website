import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'text-muted flex items-center gap-3 text-xs font-medium tracking-[0.18em] uppercase',
        className,
      )}
    >
      <span aria-hidden className="bg-sage inline-block h-px w-8" />
      {children}
    </p>
  );
}
