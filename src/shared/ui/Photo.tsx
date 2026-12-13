import type { PhotoAsset } from '@/content/photos';
import { cn } from '@/shared/lib/cn';
import { unsplashSrcSet, unsplashUrl } from '@/shared/lib/unsplash';

interface PhotoProps {
  photo: PhotoAsset;
  /** Rendered width hint for the browser, e.g. "(min-width: 768px) 50vw, 100vw". */
  sizes: string;
  className?: string;
  /** Above-the-fold image: load immediately with high priority. */
  priority?: boolean;
  /** Decorative use (the scene is already described in text): empty alt. */
  decorative?: boolean;
  /** Marks the image for the scroll-depth parallax inside an overflow-hidden frame. */
  depth?: boolean;
}

export function Photo({ photo, sizes, className, priority, decorative, depth }: PhotoProps) {
  return (
    <img
      src={unsplashUrl(photo.path, 1080)}
      srcSet={unsplashSrcSet(photo.path)}
      sizes={sizes}
      alt={decorative ? '' : photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      data-depth-img={depth ? '' : undefined}
      className={cn('block h-full w-full object-cover', className)}
    />
  );
}
