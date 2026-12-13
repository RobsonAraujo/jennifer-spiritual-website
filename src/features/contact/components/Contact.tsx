import { Mail, MessageCircle, MessageSquareText, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { siteConfig } from '@/config/site.config';
import { contact } from '@/content/en';
import { contactLinks } from '@/shared/lib/contact';
import { BranchWatermark } from '@/shared/illustrations';
import { cn } from '@/shared/lib/cn';
import { CopyButton, Eyebrow, Heading, Section } from '@/shared/ui';
import { ContactForm } from './ContactForm';

interface Channel {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  copyLabel: string;
}

/** Each channel opens on click; the copy button is there for when no app handles the link. */
const channels: Channel[] = [
  {
    label: contact.channels.whatsapp,
    value: siteConfig.phone.display,
    href: contactLinks.whatsapp,
    icon: MessageCircle,
    copyLabel: contact.copy.phone,
  },
  {
    label: contact.channels.sms,
    value: siteConfig.phone.display,
    href: contactLinks.sms,
    icon: MessageSquareText,
    copyLabel: contact.copy.phone,
  },
  {
    label: contact.channels.email,
    value: siteConfig.email,
    href: contactLinks.email,
    icon: Mail,
    copyLabel: contact.copy.email,
  },
];

/** Lets a long email wrap neatly after the "@" on narrow phones instead of being cut off. */
function breakable(value: string): ReactNode {
  const at = value.indexOf('@');
  if (at < 0) return value;
  return (
    <>
      {value.slice(0, at + 1)}
      <wbr />
      {value.slice(at + 1)}
    </>
  );
}

export function Contact() {
  // While the form is off, the channels move into its white card on the right.
  const showForm = siteConfig.contactFormEnabled;
  const channelList = (
    <ul className={cn(showForm && 'border-line mt-10 border-t')}>
      {channels.map(({ label, value, href, icon: Icon, copyLabel }) => (
        <li
          key={label}
          data-reveal="fade"
          className={cn(
            'border-line flex items-center gap-1 border-b sm:gap-2',
            !showForm && 'last:border-b-0',
          )}
        >
          <a
            href={href}
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group hover:text-blue flex min-h-16 min-w-0 flex-1 items-center gap-3 py-4 transition-colors sm:gap-4"
          >
            <Icon aria-hidden className="text-green size-5 shrink-0" strokeWidth={1.5} />
            <span className="flex min-w-0 flex-col">
              <span className="text-muted text-xs tracking-[0.14em] uppercase">{label}</span>
              <span className="text-base [overflow-wrap:anywhere] sm:text-lg">
                {breakable(value)}
              </span>
            </span>
          </a>
          <CopyButton value={value} label={copyLabel} copiedLabel={contact.copy.copied} />
        </li>
      ))}
    </ul>
  );

  return (
    <Section
      id="contact"
      labelledBy="contact-title"
      decor={
        <>
          <div className="wash-warm-up absolute inset-0" />
          <div
            data-drift="60"
            className="text-sage absolute -bottom-16 -left-40 hidden w-[28rem] -scale-x-100 opacity-30 md:block"
          >
            <BranchWatermark className="h-auto w-full" />
          </div>
        </>
      }
    >
      <div
        className={cn(
          'grid gap-14 md:gap-20',
          showForm ? 'md:grid-cols-[0.9fr_1.1fr]' : 'md:grid-cols-2 md:items-end',
        )}
      >
        <div>
          <div data-reveal="fade">
            <Eyebrow>{contact.eyebrow}</Eyebrow>
          </div>
          <Heading
            id="contact-title"
            heading={contact.heading}
            className="mt-6 text-5xl md:text-7xl"
          />
          <p data-reveal="fade" className="text-muted mt-6 max-w-md text-lg">
            {contact.body}
          </p>

          {showForm ? channelList : null}
        </div>

        <div
          data-reveal="fade"
          className={cn(
            'bg-surface/90 min-w-0 rounded-[2rem] shadow-[0_30px_80px_-40px_rgba(28,43,58,0.35)]',
            showForm ? 'p-6 md:p-10' : 'px-4 py-2 sm:px-6 md:px-10 md:py-4',
          )}
        >
          {showForm ? <ContactForm /> : channelList}
        </div>
      </div>
    </Section>
  );
}
