import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/site.config';
import { header, nav } from '@/content/en';
import { cn } from '@/shared/lib/cn';
import { ButtonLink } from '@/shared/ui';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
  /** Over the hero photo the bar is transparent, so its text turns light. */
  const solid = scrolled || open;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-500',
        solid ? 'bg-bg/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 md:h-20 md:px-10">
        <a href="#top" className="flex items-baseline gap-2" onClick={close}>
          <span
            className={cn(
              'font-display text-[1.75rem] leading-none transition-colors duration-500',
              solid ? 'text-blue' : 'text-bg',
            )}
          >
            {siteConfig.brand.name}
          </span>
          <span
            className={cn(
              'text-xs font-medium tracking-[0.18em] whitespace-nowrap uppercase transition-colors duration-500',
              solid ? 'text-green' : 'text-green-soft',
            )}
          >
            {siteConfig.brand.tagline}
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                'inline-flex min-h-11 items-center text-[0.95rem] transition-colors duration-500',
                solid ? 'text-muted hover:text-ink' : 'text-bg/85 hover:text-bg',
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <ButtonLink
              href="#book"
              variant={solid ? 'primary' : 'light'}
              className="min-h-11 px-5 py-2.5 text-sm"
            >
              {header.cta}
            </ButtonLink>
          </div>
          <button
            type="button"
            className={cn(
              'inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-500 lg:hidden',
              solid ? 'text-ink' : 'text-bg',
            )}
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
