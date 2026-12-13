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
