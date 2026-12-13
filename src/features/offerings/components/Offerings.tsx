import { siteConfig, type SiteConfig } from '@/config/site.config';
import { offerings } from '@/content/en';
import { photos, type PhotoAsset } from '@/content/photos';
import { cn } from '@/shared/lib/cn';
import { contactLinks } from '@/shared/lib/contact';
import { ArrowButton, Eyebrow, Heading, Photo, Section, ValueOrTodo } from '@/shared/ui';
import { getOfferingDetails } from '../lib/offeringDetails';

type OfferingKey = (typeof offerings.items)[number]['key'];

const offeringPhotos: Record<OfferingKey, PhotoAsset> = {
  freeSession: photos.sharedCup,
  individual: photos.laptopTea,
  group: photos.groupCircle,
  inPerson: photos.twoChairs,
};

interface OfferingsProps {
  config?: SiteConfig;
}

/**
 * Offerings as editorial photo cards in a staggered two-column layout: a rounded photo
 * with a frosted label, then the text, price and length underneath.
 */
export function Offerings({ config = siteConfig }: OfferingsProps) {
  const links = { whatsapp: contactLinks.whatsapp, booking: '#book' };

  return (
    <Section
      id="offerings"
      labelledBy="offerings-title"
      decor={<div className="wash-mist absolute inset-0" />}
    >
      <div data-reveal="fade">
        <Eyebrow>{offerings.eyebrow}</Eyebrow>
      </div>
      <Heading
        id="offerings-title"
        heading={offerings.heading}
        className="mt-6 max-w-4xl text-5xl md:text-7xl"
      />

      <ol className="mt-14 grid gap-x-10 gap-y-16 md:mt-20 md:grid-cols-2 md:gap-y-24">
        {offerings.items.map((item, i) => {
          const details = getOfferingDetails(item.key, config, links);
          return (
            <li
              key={item.key}
              data-reveal="fade"
              className={cn('flex flex-col', i % 2 === 1 && 'md:translate-y-28')}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] md:aspect-[5/4]">
                <Photo
                  photo={offeringPhotos[item.key]}
                  sizes="(min-width: 768px) 34rem, 100vw"
                  decorative
                  depth
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(28,43,58,0.55)_100%)]"
                />
                <p className="glass text-bg absolute bottom-4 left-4 flex items-center gap-3 rounded-full py-2 pr-4 pl-2 text-sm font-medium">
                  <span className="bg-bg text-blue font-display grid size-8 place-items-center rounded-full text-base">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.format}
                </p>
              </div>

              <div className="mt-7 flex items-start justify-between gap-6">
                <div>
                  <h3 className="text-3xl md:text-4xl">{item.title}</h3>
                  <p className="text-muted mt-3 max-w-md">{item.body}</p>
                </div>
                <ArrowButton href={details.href} label={item.cta} className="mt-1" />
              </div>

              <dl className="border-line mt-6 flex flex-wrap gap-x-10 gap-y-3 border-t pt-5 text-sm">
                <div>
                  <dt className="text-muted text-xs tracking-[0.14em] uppercase">
                    {offerings.priceLabel}
                  </dt>
                  <dd className="font-display mt-1 text-2xl">
                    {details.isFree ? (
                      offerings.free
                    ) : (
                      <ValueOrTodo value={details.price} what="price" />
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted text-xs tracking-[0.14em] uppercase">
                    {offerings.lengthLabel}
                  </dt>
                  <dd className="font-display mt-1 text-2xl">
                    <ValueOrTodo value={details.length} what="length" />
                  </dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ol>
      <div aria-hidden className="hidden h-28 md:block" />
    </Section>
  );
}
