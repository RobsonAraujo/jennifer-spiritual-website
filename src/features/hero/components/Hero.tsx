import { ArrowDown, ChevronDown, MessageCircle } from 'lucide-react';
import { useRef } from 'react';
import { hero } from '@/content/en';
import { media } from '@/content/media';
import { contactLinks } from '@/shared/lib/contact';
import { useParallax, useReveal } from '@/shared/motion';
import { ButtonLink, Heading } from '@/shared/ui';
import { HeroMedia } from './HeroMedia';

/**
 * Hero: the video fills the first screen with nothing on top of it (like the reference);
 * the message and the two calls to action sit in a calm band right underneath.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  useParallax(ref);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative pt-16 md:pt-20">
      <div className="bg-ink relative isolate h-[72svh] min-h-[24rem] overflow-hidden md:h-[calc(100svh-5rem)] md:min-h-[38rem]">
        <HeroMedia />
        <a
          href="#intro"
          aria-label={hero.scrollCue}
          title={hero.scrollCue}
          className="absolute bottom-4 left-1/2 z-10 inline-flex size-12 -translate-x-1/2 items-center justify-center text-white opacity-90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] transition-opacity hover:opacity-100 md:bottom-6"
        >
          <ChevronDown aria-hidden className="size-[1.8rem]" strokeWidth={1.5} />
        </a>
      </div>

      {/* Intro band: the video "melts" into frosted glass (blurred frame + dark veil) */}
      <div id="intro" className="text-bg relative isolate overflow-hidden bg-[#1d2a26]">
        <img
          src={media.heroVideo.backdrop}
          alt=""
          aria-hidden
          decoding="async"
          className="absolute inset-0 -z-20 size-full scale-110 object-cover object-[50%_80%] blur-lg"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(16_24_22/0.64)_0%,rgb(16_24_22/0.8)_100%)]"
        />
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 md:grid-cols-2 md:items-end md:gap-14 md:px-10 md:py-24">
          <div>
            <p
              data-reveal="fade"
              className="text-linen text-xs font-medium tracking-[0.2em] uppercase"
            >
              {hero.eyebrow}
            </p>
            <Heading
              as="h1"
              id="hero-title"
              heading={hero.heading}
              accentClassName="text-linen"
              className="text-bg mt-5 text-[2.75rem] md:text-7xl"
            />
          </div>
          <div>
            <p data-reveal="fade" className="text-bg/80 text-lg">
              {hero.body}
            </p>
            <div data-reveal="fade" className="mt-8 flex flex-wrap gap-3 lg:flex-nowrap">
              <ButtonLink
                href="#book"
                variant="light"
                className="whitespace-nowrap lg:px-5 lg:text-sm"
                icon={<ArrowDown aria-hidden className="size-4" strokeWidth={1.75} />}
              >
                {hero.primaryCta}
              </ButtonLink>
              <ButtonLink
                href={contactLinks.whatsapp}
                variant="ghostLight"
                className="whitespace-nowrap lg:px-5 lg:text-sm"
                icon={<MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />}
              >
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
