import { siteConfig } from '@/config/site.config';
import { footer, nav } from '@/content/en';
import { media } from '@/content/media';
import { photos } from '@/content/photos';
import { contactLinks } from '@/shared/lib/contact';
import { FooterIllustration } from '@/shared/illustrations';

/** One credit per photographer, in page order. */
const credits = [...new Map(Object.values(photos).map((p) => [p.credit.name, p.credit])).values()];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-3 pb-3 md:px-5 md:pb-5">
      <div className="bg-blue text-bg relative overflow-hidden rounded-[2rem] px-6 pt-14 pb-10 md:px-14 md:pt-20">
        <FooterIllustration className="text-blue-soft pointer-events-none absolute -right-10 bottom-0 w-[34rem] max-w-[90%] opacity-50 md:right-6 md:opacity-80" />

        <div className="relative grid gap-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <p className="font-display text-5xl leading-none md:text-6xl">
              {siteConfig.brand.name}
            </p>
            <p className="text-green-soft mt-2 text-xs font-medium tracking-[0.2em] uppercase">
              {siteConfig.brand.tagline}
            </p>
            <p className="text-bg/80 mt-6 max-w-xs">{footer.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <p className="text-green-soft text-xs tracking-[0.18em] uppercase">{footer.navTitle}</p>
            <ul className="mt-4 space-y-1">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="hover:text-blue-soft inline-flex min-h-10 items-center transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-green-soft text-xs tracking-[0.18em] uppercase">
              {footer.contactTitle}
            </p>
            <ul className="mt-4 space-y-1">
              <li>
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-soft inline-flex min-h-10 items-center transition-colors"
                >
                  WhatsApp · {siteConfig.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={contactLinks.email}
                  className="hover:text-blue-soft inline-flex min-h-10 items-center break-all transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="text-bg/80 min-h-10 py-2">
                {siteConfig.location.city}, {siteConfig.location.regionLong}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-bg/20 relative mt-16 border-t pt-6 text-sm md:mt-24">
          <p className="text-bg/80 max-w-2xl">{footer.crisis}</p>
          <p className="text-bg/80 mt-4 text-xs leading-relaxed">
            {footer.photoCredits}{' '}
            {credits.map((c, i) => (
              <span key={c.name}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bg underline decoration-bg/30 underline-offset-2"
                >
                  {c.name}
                </a>
                {i < credits.length - 1 ? ', ' : '.'}
              </span>
            ))}
          </p>
          <p className="text-bg/80 mt-2 text-xs leading-relaxed">
            {footer.videoCredit}{' '}
            <a
              href={media.heroVideo.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bg decoration-bg/30 underline underline-offset-2"
            >
              {media.heroVideo.credit.name}
            </a>{' '}
            {footer.videoSource} {footer.musicCredit}{' '}
            <a
              href={media.heroMusic.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bg decoration-bg/30 underline underline-offset-2"
            >
              “{media.heroMusic.title}” ({media.heroMusic.composer}), {footer.performedBy}{' '}
              {media.heroMusic.performer}
            </a>
            ,{' '}
            <a
              href={media.heroMusic.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bg decoration-bg/30 underline underline-offset-2"
            >
              {media.heroMusic.license}
            </a>
            .
          </p>
          <p className="text-bg/80 mt-4">
            © {year} {siteConfig.brand.name} · {siteConfig.brand.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
