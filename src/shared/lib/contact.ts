import { siteConfig } from '@/config/site.config';
import { buildMailtoUrl, buildSmsUrl, buildWhatsAppUrl } from './contactLinks';

/** Ready-to-use links for Jennifer's channels, built from site.config. */
export const contactLinks = {
  whatsapp: buildWhatsAppUrl(siteConfig.phone.e164, siteConfig.whatsappMessage),
  sms: buildSmsUrl(siteConfig.phone.e164, siteConfig.whatsappMessage),
  email: buildMailtoUrl({ to: siteConfig.email, subject: 'Spiritual direction' }),
} as const;
