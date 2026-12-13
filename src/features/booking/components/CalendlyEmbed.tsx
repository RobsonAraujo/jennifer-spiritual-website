import { CalendarDays, ExternalLink, MessageCircle } from 'lucide-react';
import { useRef } from 'react';
import { booking } from '@/content/en';
import { useInView } from '@/shared/lib/useInView';
import { ButtonLink, TodoMark } from '@/shared/ui';
import { buildCalendlyEmbedUrl, isValidCalendlyUrl } from '../lib/calendly';

interface CalendlyEmbedProps {
  url: string | null;
  whatsappHref: string;
}

/** Calendly inline calendar, mounted only when the section gets close (keeps the page light). */
export function CalendlyEmbed({ url, whatsappHref }: CalendlyEmbedProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  if (!isValidCalendlyUrl(url)) {
    return (
      <div
        data-testid="calendly-placeholder"
        className="border-sand/60 bg-surface flex flex-col items-start gap-6 rounded-[2rem] border-2 border-dashed p-8 md:p-12"
      >
        <CalendarDays aria-hidden className="text-green size-8" strokeWidth={1.5} />
        <p className="text-lg">
          <TodoMark what={booking.calendlyTodo} />
        </p>
        <ButtonLink
          href={whatsappHref}
          variant="ghost"
          icon={<MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />}
        >
          {booking.noTimeFits}
        </ButtonLink>
      </div>
    );
  }

  const embedDomain = typeof window !== 'undefined' ? window.location.host : '';

  return (
    <div>
      <div
        ref={ref}
        className="bg-surface border-line relative h-[44rem] overflow-hidden rounded-[2rem] border md:h-[46rem]"
      >
        {inView ? (
          <iframe
            title={booking.iframeTitle}
            src={buildCalendlyEmbedUrl(url, embedDomain)}
            className="h-full w-full"
            loading="lazy"
          />
        ) : (
          <p className="text-muted absolute inset-0 grid place-items-center">{booking.loading}</p>
        )}
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
        >
          <ExternalLink aria-hidden className="size-4" strokeWidth={1.75} />
          {booking.openExternally}
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
        >
          <MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />
          {booking.noTimeFits}
        </a>
      </div>
    </div>
  );
}
