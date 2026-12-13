export const UNSPLASH_WIDTHS = [480, 768, 1080, 1440, 1920] as const;

/** One sized URL from Unsplash's image CDN (imgix params: width, quality, auto format, crop). */
export function unsplashUrl(photoPath: string, width: number, quality = 70): string {
  return `https://images.unsplash.com/${photoPath}?w=${width}&q=${quality}&auto=format&fit=crop`;
}

/** srcset so phones download small files and big screens get sharp ones. */
export function unsplashSrcSet(
  photoPath: string,
  widths: readonly number[] = UNSPLASH_WIDTHS,
): string {
  return widths.map((w) => `${unsplashUrl(photoPath, w)} ${w}w`).join(', ');
}
