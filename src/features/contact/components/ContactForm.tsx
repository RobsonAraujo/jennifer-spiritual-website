import { Mail, MessageCircle } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { siteConfig } from '@/config/site.config';
import { contact } from '@/content/en';
import { cn } from '@/shared/lib/cn';
import {
  buildContactMailto,
  buildContactWhatsApp,
  hasErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../lib/contactForm';

interface ContactFormProps {
  /** Where to send the visitor; injectable for tests. */
  onNavigate?: (url: string, target: 'self' | 'blank') => void;
}

const defaultNavigate: NonNullable<ContactFormProps['onNavigate']> = (url, target) => {
  if (target === 'blank') window.open(url, '_blank', 'noopener,noreferrer');
  else window.location.assign(url);
};

const initialValues: ContactFormValues = { name: '', preference: '', message: '' };

/** No backend: the note opens in the visitor's email app (or WhatsApp), ready to send. */
export function ContactForm({ onNavigate = defaultNavigate }: ContactFormProps) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const id = useId();
  const t = contact.form;

  const update = (field: keyof ContactFormValues) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (field in errors) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submitTo = (channel: 'email' | 'whatsapp') => {
    const nextErrors = validateContactForm(values, t.errors);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;
    if (channel === 'email') {
      onNavigate(buildContactMailto(values, siteConfig.email, t.emailSubject), 'self');
    } else {
      onNavigate(buildContactWhatsApp(values, siteConfig.phone.e164), 'blank');
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    submitTo('email');
  };

  const fieldClass = (invalid: boolean) =>
    cn(
      'bg-surface w-full rounded-2xl border px-4 py-3.5 text-base outline-none transition-colors focus:border-blue',
      invalid ? 'border-red-700' : 'border-line',
    );

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6" aria-label="Contact form">
      <div>
        <label htmlFor={`${id}-name`} className="mb-2 block text-sm font-medium">
          {t.nameLabel}
        </label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={(e) => update('name')(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
          className={fieldClass(Boolean(errors.name))}
        />
        {errors.name ? (
          <p id={`${id}-name-error`} role="alert" className="mt-2 text-sm text-red-800">
            {errors.name}
          </p>
        ) : null}
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">{t.preferenceLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {t.preferences.map((option) => {
            const checked = values.preference === option;
            return (
              <label
                key={option}
                className={cn(
                  'inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm transition-colors',
                  checked ? 'border-blue bg-blue text-bg' : 'border-line hover:border-blue',
                )}
              >
                <input
                  type="radio"
                  name="preference"
                  value={option}
                  checked={checked}
                  onChange={() => update('preference')(option)}
                  className="sr-only"
                />
                {option}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor={`${id}-message`} className="mb-2 block text-sm font-medium">
          {t.messageLabel}
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => update('message')(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          className={cn(fieldClass(Boolean(errors.message)), 'resize-y')}
        />
        {errors.message ? (
          <p id={`${id}-message-error`} role="alert" className="mt-2 text-sm text-red-800">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="bg-blue text-bg hover:bg-blue-deep inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full px-6 py-3 font-medium transition-colors"
        >
          <Mail aria-hidden className="size-4" strokeWidth={1.75} />
          {t.submit}
        </button>
        <button
          type="button"
          onClick={() => submitTo('whatsapp')}
          className="border-ink/25 hover:border-blue hover:text-blue inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border px-6 py-3 font-medium transition-colors"
        >
          <MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />
          {t.whatsappAlt}
        </button>
      </div>
      <p className="text-muted text-sm">{t.submitHint}</p>
    </form>
  );
}
