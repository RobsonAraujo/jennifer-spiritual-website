import { siteConfig } from '@/config/site.config';
import { booking } from '@/content/en';
import { contactLinks } from '@/shared/lib/contact';
import { ContourLines } from '@/shared/illustrations';
import { Eyebrow, Heading, Section } from '@/shared/ui';
import { CalendlyEmbed } from './CalendlyEmbed';

export function Booking() {
  return (
    <Section
      id="book"
      labelledBy="book-title"
      decor={
        <>
          <div className="wash-warm absolute inset-0" />
          <div
            data-drift="50"
            className="text-blue-soft absolute inset-x-0 bottom-0 h-[60%] opacity-70"
          >
            <ContourLines className="h-full w-full" />
          </div>
        </>
      }
    >
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <div data-reveal="fade">
            <Eyebrow>{booking.eyebrow}</Eyebrow>
          </div>
          <Heading
            id="book-title"
            heading={booking.heading}
            className="mt-6 text-5xl md:text-6xl"
          />
          <p data-reveal="fade" className="text-muted mt-6 max-w-sm text-lg">
            {booking.body}
          </p>
        </div>
        <div data-reveal="fade">
          <CalendlyEmbed url={siteConfig.calendlyUrl} whatsappHref={contactLinks.whatsapp} />
        </div>
      </div>
    </Section>
  );
}
