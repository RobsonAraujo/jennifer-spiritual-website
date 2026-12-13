import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { cn } from '@/shared/lib/cn';
import { useMagnetic } from '@/shared/motion';

interface ArrowButtonProps {
  href: string;
  label: string;
  tone?: 'blue' | 'light';
  className?: string;
}

/** Round arrow link that leans toward the cursor (desktop, motion allowed). */
export function ArrowButton({ href, label, tone = 'blue', className }: ArrowButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  useMagnetic(ref);
  const external = href.startsWith('http');

  return (
    <a
      ref={ref}
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'group/arrow inline-flex size-12 shrink-0 items-center justify-center rounded-full transition-colors duration-300 md:size-14',
        tone === 'blue' ? 'bg-blue text-bg hover:bg-blue-deep' : 'bg-bg text-blue hover:bg-surface',
        className,
      )}
    >
      <ArrowUpRight
        aria-hidden
        className="size-5 transition-transform duration-500 ease-(--ease-calm) group-hover/arrow:rotate-45"
        strokeWidth={1.5}
      />
    </a>
  );
}
