import type { RichHeading } from '@/content/en';
import { cn } from '@/shared/lib/cn';

interface HeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  heading: RichHeading;
  className?: string;
  /** Colour of the italic accent; blue by default, lighter on dark backgrounds. */
  accentClassName?: string;
  /** Reveal the heading line by line on scroll. */
  reveal?: boolean;
}

/** Serif heading with an italic accent, the signature of the visual direction. */
export function Heading({
  as: Tag = 'h2',
  id,
  heading,
  className,
  accentClassName = 'text-blue',
  reveal = true,
}: HeadingProps) {
  return (
    <Tag id={id} className={className} data-reveal={reveal ? 'lines' : undefined}>
      {heading.lead} <em className={cn('italic', accentClassName)}>{heading.accent}</em>
      {heading.tail ? ` ${heading.tail}` : null}
    </Tag>
  );
}
