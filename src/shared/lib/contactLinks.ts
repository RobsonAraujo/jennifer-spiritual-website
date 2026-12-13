/** Keeps only digits, so "+1 (978) 761-6137" becomes "19787616137". */
export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

/** wa.me expects the international number with digits only and no "+". */
export function buildWhatsAppUrl(phone: string, message?: string): string {
  const base = `https://wa.me/${normalizePhoneDigits(phone)}`;
  const text = message?.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/**
 * "sms:+1...?&body=" is understood by both iOS (which wants "&body=")
 * and Android (which wants "?body="), so one link works on both.
 */
export function buildSmsUrl(phone: string, body?: string): string {
  const base = `sms:+${normalizePhoneDigits(phone)}`;
  const text = body?.trim();
  return text ? `${base}?&body=${encodeURIComponent(text)}` : base;
}

export interface MailtoOptions {
  to: string;
  subject?: string;
  body?: string;
}

/** Uses encodeURIComponent (spaces as %20) because many mail clients show "+" literally. */
export function buildMailtoUrl({ to, subject, body }: MailtoOptions): string {
  const params = [
    subject ? `subject=${encodeURIComponent(subject)}` : null,
    body ? `body=${encodeURIComponent(body)}` : null,
  ].filter(Boolean);
  return `mailto:${to}${params.length ? `?${params.join('&')}` : ''}`;
}
