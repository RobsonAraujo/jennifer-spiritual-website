/**
 * Builds the inline-embed URL for a public Calendly link.
 * Colour params only apply on paid Calendly plans; harmless on the free plan.
 */
export function buildCalendlyEmbedUrl(url: string, embedDomain: string): string {
  const u = new URL(url);
  u.searchParams.set('embed_type', 'Inline');
  u.searchParams.set('embed_domain', embedDomain);
  u.searchParams.set('hide_gdpr_banner', '1');
  u.searchParams.set('background_color', 'ffffff');
  u.searchParams.set('text_color', '1c2b3a');
  u.searchParams.set('primary_color', '2e5170');
  return u.toString();
}

/** Accepts only https calendly.com links, so a typo never embeds a foreign page. */
export function isValidCalendlyUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  try {
    const u = new URL(url);
    return (
      u.protocol === 'https:' &&
      (u.hostname === 'calendly.com' || u.hostname.endsWith('.calendly.com'))
    );
  } catch {
    return false;
  }
}

/** Below this the message is a loading blip (Calendly sends 2px, 26px…), not the real page. */
const MIN_REAL_HEIGHT = 300;

function isCalendlyOrigin(origin: string): boolean {
  try {
    const host = new URL(origin).hostname;
    return host === 'calendly.com' || host.endsWith('.calendly.com');
  } catch {
    return false;
  }
}

/**
 * Calendly's embed posts `{ event: 'calendly.page_height', payload: { height: '832px' } }`
 * whenever its content changes size. Returns that height in px, or null for anything else,
 * so the frame can grow to fit instead of scrolling inside.
 */
export function readCalendlyHeight(origin: string, data: unknown): number | null {
  if (!isCalendlyOrigin(origin) || typeof data !== 'object' || data === null) return null;
  const { event, payload } = data as { event?: unknown; payload?: { height?: unknown } };
  if (event !== 'calendly.page_height') return null;
  const height = Number.parseFloat(String(payload?.height ?? ''));
  return Number.isFinite(height) && height >= MIN_REAL_HEIGHT ? Math.ceil(height) : null;
}
