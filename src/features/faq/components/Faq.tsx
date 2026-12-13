import { Plus } from 'lucide-react';
import { useId, useState } from 'react';
import { faq } from '@/content/en';
import { cn } from '@/shared/lib/cn';
import { Eyebrow, Heading, Section } from '@/shared/ui';

interface FaqItem {
  q: string;
  a: string;
}

export function FaqList({ items }: { items: readonly FaqItem[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const baseId = useId();

  const toggle = (index: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <ul className="border-line border-t">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <li key={item.q} data-reveal="fade" className="border-line border-b">
            <h3 className="font-sans text-lg font-normal tracking-normal">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="hover:text-blue flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors"
              >
                <span className="font-display text-2xl md:text-3xl">{item.q}</span>
                <span
                  aria-hidden
                  className={cn(
                    'border-line inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-transform duration-500 motion-reduce:transition-none',
                    isOpen && 'rotate-45',
                  )}
                >
                  <Plus className="size-4" strokeWidth={1.5} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6"
            >
              <p className="text-muted max-w-2xl text-lg">{item.a}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title" className="bg-surface">
      <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <div data-reveal="fade">
            <Eyebrow>{faq.eyebrow}</Eyebrow>
          </div>
          <Heading id="faq-title" heading={faq.heading} className="mt-6 text-5xl md:text-6xl" />
        </div>
        <FaqList items={faq.items} />
      </div>
    </Section>
  );
}
