import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { copyText } from '@/shared/lib/clipboard';
import { cn } from '@/shared/lib/cn';

interface CopyButtonProps {
  /** What goes to the clipboard */
  value: string;
  /** Accessible name, e.g. "Copy email address" */
  label: string;
  /** Short confirmation shown (and announced) after copying */
  copiedLabel: string;
  className?: string;
}

const CONFIRM_MS = 2000;

/** Small icon button that copies a value and confirms with a check and a word. */
export function CopyButton({ value, label, copiedLabel, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), CONFIRM_MS);
    return () => window.clearTimeout(t);
  }, [copied]);

  return (
    <span className={cn('inline-flex shrink-0 items-center gap-1', className)}>
      <span role="status" className="text-green text-xs font-medium">
        {copied ? copiedLabel : ''}
      </span>
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={() => {
          void copyText(value).then((ok) => ok && setCopied(true));
        }}
        className="text-muted hover:text-blue hover:bg-blue-soft/40 inline-flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors"
      >
        {copied ? (
          <Check aria-hidden className="text-green size-[1.1rem]" strokeWidth={2} />
        ) : (
          <Copy aria-hidden className="size-[1.1rem]" strokeWidth={1.75} />
        )}
      </button>
    </span>
  );
}
