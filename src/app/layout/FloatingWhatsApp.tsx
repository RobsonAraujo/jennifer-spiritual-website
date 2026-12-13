import { MessageCircle } from 'lucide-react';
import { floatingWhatsApp } from '@/content/en';
import { contactLinks } from '@/shared/lib/contact';

/** Always-available WhatsApp shortcut (wa.me). */
export function FloatingWhatsApp() {
  return (
    <a
      href={contactLinks.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floatingWhatsApp}
      title={floatingWhatsApp}
      className="bg-blue text-bg hover:bg-blue-deep fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex size-14 items-center justify-center rounded-full shadow-[0_10px_30px_-10px_rgba(28,43,58,0.5)] transition-colors duration-300 md:right-6 md:bottom-6"
    >
      <MessageCircle aria-hidden className="size-6" strokeWidth={1.6} />
    </a>
  );
}
