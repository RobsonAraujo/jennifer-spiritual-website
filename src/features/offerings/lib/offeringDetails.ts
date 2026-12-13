import type { SiteConfig } from '@/config/site.config';

export type OfferingKey = keyof SiteConfig['offerings'];

export interface OfferingDetails {
  /** `null` means unknown: render a [A PREENCHER] marker. */
  price: string | null;
  length: string | null;
  isFree: boolean;
  href: string;
}

/**
 * Merges config facts with the right call to action:
 * bookable offerings go to the calendar, the rest start with a WhatsApp message.
 */
export function getOfferingDetails(
  key: OfferingKey,
  config: SiteConfig,
  links: { whatsapp: string; booking: string },
): OfferingDetails {
  if (key === 'freeSession') {
    return {
      price: null,
      length: config.offerings.freeSession.length,
      isFree: true,
      href: links.booking,
    };
  }
  const { price, length } = config.offerings[key];
  const href = key === 'individual' ? links.booking : links.whatsapp;
  return { price, length, isFree: false, href };
}
