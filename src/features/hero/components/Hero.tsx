import { ArrowDown, MessageCircle } from 'lucide-react';
import { useRef } from 'react';
import { hero } from '@/content/en';
import { contactLinks } from '@/shared/lib/contact';
import { useParallax, useReveal } from '@/shared/motion';
import { ButtonLink, Heading } from '@/shared/ui';
import { HeroMedia } from './HeroMedia';

/**
 * Hero: full-bleed video filling the first screen under the solid header (a quiet conversation over tea),
 * with the message in a deep-blue panel that leaves the faces in view.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  useParallax(ref);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative pt-16 md:pt-20">
      <div className="relative">
        <div className="bg-ink relative isolate h-[58svh] min-h-[22rem] overflow-hidden md:h-[calc(100svh-5rem)] md:min-h-[38rem]">
          <HeroMedia />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(200deg,rgba(28,43,58,0)_40%,rgba(28,43,58,0.45)_100%)]"
          />
        </div>

        <div className="bg-blue-deep text-bg relative mx-3 -mt-16 rounded-[1.5rem] p-7 shadow-[0_30px_80px_-30px_rgba(28,43,58,0.6)] md:absolute md:bottom-10 md:left-10 lg:left-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] md:mx-0 md:mt-0 md:max-w-[40rem] md:rounded-[1.75rem] md:p-9">
          <p
            data-reveal="fade"
            className="text-green-soft text-xs font-medium tracking-[0.2em] uppercase"
          >
            {hero.eyebrow}
          </p>
          <Heading
            as="h1"
            id="hero-title"
            heading={hero.heading}
            accentClassName="text-blue-soft"
            className="text-bg mt-4 text-[2.6rem] md:text-[3.4rem]"
          />
          <p data-reveal="fade" className="text-bg/85 mt-4 text-[0.98rem] md:text-[0.95rem]">
            {hero.body}
          </p>
          <div data-reveal="fade" className="mt-6 flex flex-wrap gap-3 md:flex-nowrap">
            <ButtonLink
              href="#book"
              variant="light"
              className="whitespace-nowrap md:px-5 md:text-sm"
              icon={<ArrowDown aria-hidden className="size-4" strokeWidth={1.75} />}
            >
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink
              href={contactLinks.whatsapp}
              variant="glass"
              className="whitespace-nowrap md:px-5 md:text-sm"
              icon={<MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />}
            >
              {hero.secondaryCta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
