import { about } from '@/content/en';
import { Check } from 'lucide-react';
import jenniferPhoto from '@/assets/photos/jennifer-oakes.jpg';
import { BranchWatermark } from '@/shared/illustrations';
import { Eyebrow, Heading, Section } from '@/shared/ui';

/** Meet Jennifer: real photo, a short bio and how she works (no invented credentials). */
export function About() {
  return (
    <Section
      id="about"
      labelledBy="about-title"
      decor={
        <>
          <div className="wash-mist-up absolute inset-0" />
          <div
            data-drift="70"
            className="text-sage absolute -right-56 bottom-0 hidden w-[30rem] opacity-25 md:block"
          >
            <BranchWatermark className="h-auto w-full" />
          </div>
        </>
      }
    >
      <div className="grid items-center gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
        <div
          data-reveal="fade"
          className="aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-40px_rgba(28,43,58,0.45)]"
        >
          {/* Landscape original (1080×810): the crop keeps her face in the frame */}
          <img
            src={jenniferPhoto}
            alt={about.photoAlt}
            width={1080}
            height={810}
            loading="lazy"
            decoding="async"
            data-depth-img
            className="block h-full w-full object-cover object-[40%_center]"
          />
        </div>

        <div>
          <div data-reveal="fade">
            <Eyebrow>{about.eyebrow}</Eyebrow>
          </div>
          <Heading id="about-title" heading={about.heading} className="mt-6 text-5xl md:text-7xl" />
          {about.bio.map((p, i) => (
            <p
              key={p}
              data-reveal="fade"
              className={i === 0 ? 'mt-8 max-w-xl text-lg' : 'text-muted mt-5 max-w-xl text-lg'}
            >
              {p}
            </p>
          ))}

          <h3 data-reveal="fade" className="mt-12 text-2xl">
            {about.practiceTitle}
          </h3>
          <ul className="mt-4">
            {about.practice.map((item) => (
              <li key={item} data-reveal="fade" className="border-line flex gap-4 border-b py-4">
                <Check aria-hidden className="text-blue mt-1 size-4 shrink-0" strokeWidth={1.75} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
