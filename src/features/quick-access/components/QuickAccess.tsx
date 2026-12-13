import { CalendarDays, MessageCircle, MessageSquareText, Sun, type LucideIcon } from 'lucide-react';
import { useRef } from 'react';
import { quickAccess } from '@/content/en';
import { contactLinks } from '@/shared/lib/contact';
import { useReveal } from '@/shared/motion';
import { ArrowButton } from '@/shared/ui';

type Key = (typeof quickAccess.items)[number]['key'];

const targets: Record<Key, { href: string; icon: LucideIcon }> = {
  whatsapp: { href: contactLinks.whatsapp, icon: MessageCircle },
  sms: { href: contactLinks.sms, icon: MessageSquareText },
  free: { href: '#book', icon: Sun },
  calendar: { href: '#book', icon: CalendarDays },
};

/** Four direct ways to start, right under the hero video. */
export function QuickAccess() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      aria-label={quickAccess.label}
      className="mx-auto w-full max-w-6xl px-5 pt-10 pb-6 md:px-10 md:pt-14"
    >
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {quickAccess.items.map((item) => {
          const { href, icon: Icon } = targets[item.key];
          return (
            <li
              key={item.key}
              data-reveal="fade"
              className="bg-surface border-line flex flex-col justify-between gap-4 rounded-2xl border p-4 md:gap-8 md:rounded-3xl md:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <Icon aria-hidden className="text-green size-5 shrink-0" strokeWidth={1.5} />
                <ArrowButton
                  href={href}
                  label={item.title}
                  tone="blue"
                  className="size-11 md:size-12"
                />
              </div>
              <div>
                <h3 className="font-sans text-base font-medium tracking-normal md:text-lg">
                  {item.title}
                </h3>
                <p className="text-muted mt-1.5 hidden text-[0.95rem] leading-relaxed md:block">
                  {item.body}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
