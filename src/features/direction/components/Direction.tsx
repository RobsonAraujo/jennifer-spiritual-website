import { direction } from '@/content/en';
import { photos } from '@/content/photos';
import { ContourLines } from '@/shared/illustrations';
import { LEAF_PATH } from '@/shared/illustrations/leaves';
import { Eyebrow, Heading, Photo, Section } from '@/shared/ui';

function LeafBullet() {
  return (
    <svg viewBox="-2 -10 30 20" aria-hidden className="mt-2 h-3 w-5 shrink-0">
      <path
        d={LEAF_PATH}
        fill="var(--color-green-soft)"
        stroke="var(--color-green)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function Direction() {
  return (
    <Section
      id="direction"
      labelledBy="direction-title"
      decor={
        <>
          <div className="wash-warm absolute inset-0" />
          <div data-drift="60" className="text-sage absolute inset-x-0 top-[8%] h-[70%] opacity-50">
            <ContourLines className="h-full w-full" />
          </div>
        </>
      }
    >
      <div className="grid gap-14 md:grid-cols-2 md:gap-20">
        <div>
          <div data-reveal="fade">
            <Eyebrow>{direction.eyebrow}</Eyebrow>
          </div>
          <Heading
            id="direction-title"
            heading={direction.heading}
            className="mt-6 text-5xl md:text-7xl"
          />
          {direction.body.map((p) => (
            <p key={p} data-reveal="fade" className="text-muted mt-8 max-w-lg text-lg">
              {p}
            </p>
          ))}
          <div
            data-reveal="fade"
            className="mt-12 aspect-[4/5] overflow-hidden rounded-[2rem] md:mt-14 md:max-w-md"
          >
            <Photo photo={photos.teaHands} sizes="(min-width: 768px) 28rem, 100vw" depth />
          </div>
        </div>

        <div className="md:sticky md:top-28 md:self-start md:pt-16">
          <h3 data-reveal="fade" className="text-3xl">
            {direction.whenTitle}
          </h3>
          <ul className="mt-6">
            {direction.when.map((item) => (
              <li
                key={item}
                data-reveal="fade"
                className="border-line flex gap-4 border-b py-4 text-lg"
              >
                <LeafBullet />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div data-reveal="fade" className="bg-green-soft/85 mt-10 rounded-3xl p-7 md:p-9">
            <h3 className="text-2xl">{direction.therapyTitle}</h3>
            <p className="text-ink/80 mt-3">{direction.therapy}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
