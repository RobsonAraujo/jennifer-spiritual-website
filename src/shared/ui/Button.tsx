import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

type Variant = 'primary' | 'ghost' | 'light' | 'ghostLight';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  icon?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary: 'bg-blue text-bg hover:bg-blue-deep',
  ghost: 'border border-ink/25 text-ink hover:border-blue hover:text-blue',
  light: 'bg-bg text-blue hover:bg-surface',
  /** Outline button for dark backgrounds */
  ghostLight: 'border border-bg/45 text-bg hover:border-bg hover:bg-bg/10',
};

/** Pill-shaped link styled as a button (all CTAs on this site navigate somewhere). */
export function ButtonLink({
  variant = 'primary',
  icon,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const external = rest.href?.startsWith('http');
  return (
    <a
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[0.95rem] font-medium transition-colors duration-300',
        variants[variant],
        className,
      )}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {icon}
      <span>{children}</span>
    </a>
  );
}
