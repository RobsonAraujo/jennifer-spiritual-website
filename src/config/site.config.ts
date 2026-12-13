/**
 * Single source of truth for business facts.
 * `null` means "not provided yet": the UI renders a visible [A PREENCHER] marker instead.
 * Never hard-code prices, durations or contact details anywhere else.
 */
export interface SiteConfig {
  brand: { name: string; tagline: string };
  phone: { display: string; e164: string };
  email: string;
  location: { city: string; region: string; regionLong: string; address: string | null };
  /** Public Calendly event or profile URL, e.g. https://calendly.com/jennifer/free-session */
  calendlyUrl: string | null;
  /**
   * The "write to Jennifer" form needs a sending service (e.g. Web3Forms) to work for
   * everyone; without one it can only open the visitor's email app. Hidden until then.
   */
  contactFormEnabled: boolean;
  whatsappMessage: string;
  offerings: {
    freeSession: { length: string | null };
    individual: { price: string | null; length: string | null };
    group: { price: string | null; length: string | null };
    inPerson: { price: string | null; length: string | null };
  };
}

export const siteConfig: SiteConfig = {
  brand: { name: 'Jennifer', tagline: 'Spiritual Guide' },
  phone: { display: '+1 (978) 761-6137', e164: '+19787616137' },
  email: 'jenniferoakessd@gmail.com',
  location: { city: 'Quincy', region: 'MA', regionLong: 'Massachusetts', address: null },
  calendlyUrl: 'https://calendly.com/robsonaracarmo/30min',
  contactFormEnabled: false,
  whatsappMessage: "Hi Jennifer, I'd like to book a free first session.",
  offerings: {
    freeSession: { length: '1 hour' },
    individual: { price: '$100 / hour', length: '1 hour' },
    group: { price: '$80 / hour', length: '1 hour' },
    inPerson: { price: '$100 / hour', length: '1 hour' },
  },
};
