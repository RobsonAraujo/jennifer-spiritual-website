import { useRef } from 'react';
import { interlude } from '@/content/en';
import { photos } from '@/content/photos';
import { useReveal, useScrollDepth } from '@/shared/motion';
import { Photo } from '@/shared/ui';

/** A breathing space between sections: an inset, rounded landscape photo with one line. */
export function Interlude() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  useScrollDepth(ref);

  return (
    <section
      ref={ref}
      id="pause"
      aria-label={interlude.label}
      className="px-3 py-3 md:px-6 md:py-6"
    >
      <div className="relative isolate flex min-h-[70svh] items-center justify-center overflow-hidden rounded-[2rem] px-6 py-24 text-center md:min-h-[85svh] md:rounded-[2.5rem]">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <Photo photo={photos.mistyTrees} sizes="100vw" decorative depth />
        </div>
        <div aria-hidden className="bg-ink/40 absolute inset-0 -z-10" />
        <div className="max-w-4xl">
          <p
            data-reveal="lines"
            className="font-display text-bg text-5xl leading-[1.05] md:text-8xl"
          >
            {interlude.heading.lead}{' '}
            <em className="text-blue-soft italic md:block">{interlude.heading.accent}</em>
          </p>
          <p data-reveal="fade" className="text-bg/85 mt-6 text-lg">
            {interlude.body}
          </p>
        </div>
      </div>
    </section>
  );
}
