import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/site.config';
import { header, nav } from '@/content/en';
import { cn } from '@/shared/lib/cn';
import { ButtonLink } from '@/shared/ui';

/** Nav links split around the centred name (desktop), like the reference. */
const SPLIT = Math.ceil(nav.length / 2);
const leftNav = nav.slice(0, SPLIT);
const rightNav = nav.slice(SPLIT);

const linkClass =
  'text-muted hover:text-ink inline-flex min-h-11 items-center text-[0.92rem] font-medium transition-colors';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        'bg-bg/95 fixed inset-x-0 top-0 z-40 backdrop-blur-md transition-shadow duration-500',
        (scrolled || open) && 'shadow-[0_1px_0_var(--color-line)]',
      )}
    >
      <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[1fr_auto] items-center gap-6 px-5 md:h-20 md:px-10 lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {leftNav.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={linkClass}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#top"
          className="flex flex-col items-start leading-none lg:items-center"
          onClick={close}
        >
          <span className="font-display text-blue text-[1.7rem] leading-none md:text-[1.9rem]">
            {siteConfig.brand.name}
          </span>
          <span className="text-muted mt-1 text-[0.68rem] font-medium tracking-[0.28em] whitespace-nowrap uppercase">
            {siteConfig.brand.tagline}
          </span>
        </a>

        <div className="flex items-center justify-end gap-8">
          <nav aria-label="More" className="hidden items-center gap-8 lg:flex">
            {rightNav.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={linkClass}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <ButtonLink href="#book" className="min-h-11 px-5 py-2.5 text-sm">
              {header.cta}
            </ButtonLink>
          </div>
          <button
            type="button"
            className="text-ink inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? header.menuClose : header.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X aria-hidden className="size-6" strokeWidth={1.5} />
            ) : (
              <Menu aria-hidden className="size-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-line bg-bg border-t px-5 pt-2 pb-8 lg:hidden"
      >
        <ul>
          {nav.map((item) => (
            <li key={item.id} className="border-line border-b">
              <a href={`#${item.id}`} onClick={close} className="font-display block py-4 text-3xl">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ButtonLink href="#book" onClick={close} className="mt-6 w-full">
          {header.cta}
        </ButtonLink>
      </nav>
    </header>
  );
}
