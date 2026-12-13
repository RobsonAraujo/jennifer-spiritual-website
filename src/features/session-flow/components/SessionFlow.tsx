import { useRef } from 'react';
import { sessionFlow } from '@/content/en';
import { gsap, RICH_MOTION, useGSAP, useReveal } from '@/shared/motion';
import { photos } from '@/content/photos';
import { Eyebrow, Photo } from '@/shared/ui';

/**
 * "What happens when we meet": on desktop with motion, the section pins and the four
 * steps light up one by one as you scroll. Everywhere else it is a plain, fully
 * visible list.
 */
export function SessionFlow() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(RICH_MOTION, () => {
        const root = ref.current;
        if (!root) return;
        const steps = gsap.utils.toArray<HTMLElement>('[data-step]', root);
        const progress = root.querySelector<HTMLElement>('[data-progress]');

        gsap.set(steps.slice(1), { opacity: 0.28 });
        if (progress) gsap.set(progress, { scaleY: 1 / steps.length, transformOrigin: 'top' });

        const tl = gsap.timeline({
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${window.innerHeight * 1.4}`,
            pin: true,
            scrub: 0.6,
          },
        });

        steps.slice(1).forEach((step, i) => {
          tl.to(steps[i] ?? step, { opacity: 0.28 }, i).to(step, { opacity: 1 }, i);
        });
        if (progress) tl.to(progress, { scaleY: 1, duration: steps.length - 1 }, 0);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="sessions"
      aria-labelledby="sessions-title"
      className="bg-blue text-bg flex min-h-svh items-center py-24 md:pt-20 md:pb-0"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:px-10">
        <div className="md:self-center">
          <div data-reveal="fade">
            <Eyebrow className="text-green-soft [&>span]:bg-green-soft">
              {sessionFlow.eyebrow}
            </Eyebrow>
          </div>
          <h2 id="sessions-title" data-reveal="lines" className="text-bg mt-6 text-5xl md:text-6xl">
            {sessionFlow.heading.lead}{' '}
            <em className="text-blue-soft italic">{sessionFlow.heading.accent}</em>
          </h2>
          <p data-reveal="fade" className="text-bg/75 mt-6 max-w-sm text-lg">
            {sessionFlow.intro}
          </p>
          <div
            data-reveal="fade"
            className="mt-10 hidden aspect-[4/3] max-w-xs overflow-hidden rounded-[1.5rem] md:block lg:max-w-sm"
          >
            <Photo photo={photos.candle} sizes="24rem" decorative />
          </div>
        </div>

        <div className="relative md:self-center">
          <div aria-hidden className="bg-bg/15 absolute top-2 bottom-2 left-0 hidden w-px md:block">
            <div data-progress className="bg-blue-soft h-full w-full" />
          </div>
          <ol className="md:pl-10">
            {sessionFlow.steps.map((step) => (
              <li
                key={step.title}
                data-step
                className="border-bg/15 border-b py-6 last:border-b-0 md:py-7"
              >
                <p className="text-green-soft text-xs font-medium tracking-[0.18em] uppercase">
                  {step.label}
                </p>
                <h3 className="text-bg mt-2 text-3xl md:text-4xl">{step.title}</h3>
                <p className="text-bg/80 mt-2 max-w-md">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
