import { buildMailtoUrl, buildWhatsAppUrl } from '@/shared/lib/contactLinks';

export interface ContactFormValues {
  name: string;
  preference: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<'name' | 'message', string>>;

export interface ContactErrorMessages {
  nameRequired: string;
  messageRequired: string;
  messageTooShort: string;
}

export const MIN_MESSAGE_LENGTH = 10;

export function validateContactForm(
  values: ContactFormValues,
  messages: ContactErrorMessages,
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!values.name.trim()) errors.name = messages.nameRequired;
  const message = values.message.trim();
  if (!message) errors.message = messages.messageRequired;
  else if (message.length < MIN_MESSAGE_LENGTH) errors.message = messages.messageTooShort;
  return errors;
}

export function hasErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** Plain-text note used for both email and WhatsApp. */
export function composeContactNote(values: ContactFormValues): string {
  const lines = [
    `Hi Jennifer,`,
    '',
    values.message.trim(),
    '',
    values.preference ? `I'm interested in: ${values.preference}` : null,
    `— ${values.name.trim()}`,
  ];
  return lines.filter((line) => line !== null).join('\n');
}

export function buildContactMailto(values: ContactFormValues, to: string, subject: string): string {
  return buildMailtoUrl({ to, subject, body: composeContactNote(values) });
}

export function buildContactWhatsApp(values: ContactFormValues, phone: string): string {
  return buildWhatsAppUrl(phone, composeContactNote(values));
}
