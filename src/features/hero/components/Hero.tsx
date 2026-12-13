import { ArrowDown, MessageCircle } from 'lucide-react';
import { useRef, type ReactNode } from 'react';
import { hero } from '@/content/en';
import { photos } from '@/content/photos';
import { contactLinks } from '@/shared/lib/contact';
import { useParallax, useReveal } from '@/shared/motion';
import { ButtonLink, Heading, Photo } from '@/shared/ui';

interface HeroProps {
  /** Rendered over the bottom of the photo (the glass quick-access strip). */
  children?: ReactNode;
}

/**
 * Full-bleed photo hero, centered serif headline (like the reference).
 * Parallax: the photo lags behind while the text rises (desktop only).
 */
export function Hero({ children }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  useParallax(ref);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="bg-ink relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      <div aria-hidden data-speed="-0.8" className="absolute inset-x-0 -top-[15%] -z-10 h-[130%]">
        <Photo photo={photos.heroLake} sizes="100vw" priority decorative />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(28,43,58,0.6)_0%,rgba(28,43,58,0.42)_35%,rgba(28,43,58,0.55)_65%,rgba(28,43,58,0.88)_100%)]"
      />

      <div
        data-speed="0.35"
        className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pt-32 pb-14 text-center md:px-10 md:pt-40"
      >
        <p
          data-reveal="fade"
          className="text-green-soft text-xs font-medium tracking-[0.22em] uppercase"
        >
          {hero.eyebrow}
        </p>
        <Heading
          as="h1"
          id="hero-title"
          heading={hero.heading}
          accentClassName="text-blue-soft"
          className="text-bg mt-6 text-[2.85rem] sm:text-7xl lg:text-[6.25rem]"
        />
        <p data-reveal="fade" className="text-bg/85 mt-7 max-w-2xl text-lg md:text-xl">
          {hero.body}
        </p>
        <div data-reveal="fade" className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink
            href="#book"
            variant="light"
            icon={<ArrowDown aria-hidden className="size-4" strokeWidth={1.75} />}
          >
            {hero.primaryCta}
          </ButtonLink>
          <ButtonLink
            href={contactLinks.whatsapp}
            variant="glass"
            icon={<MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />}
          >
            {hero.secondaryCta}
          </ButtonLink>
        </div>
      </div>

      {children ? (
        <div className="mx-auto w-full max-w-6xl px-3 pb-3 md:px-6 md:pb-8">{children}</div>
      ) : null}
    </section>
  );
}
