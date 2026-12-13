import { media } from '@/content/media';

/**
 * Hero videos we compared before choosing (all Pexels, free, no faces). Kept so the
 * choice can be shown to the client again: open the site with ?videos in the address
 * (desktop only) and a "Next video" button cycles through them. The first one is the
 * video on the site; the others are light 1280 px previews in public/video-options/.
 */
export const VIDEO_OPTIONS = [
  { key: 'outdoorTea', src: media.heroVideo.src },
  { key: 'trayTwoChairs', src: '/video-options/tray-two-chairs.mp4' },
  { key: 'handOnCup', src: '/video-options/hand-on-cup.mp4' },
  { key: 'teaSetFromAbove', src: '/video-options/tea-set-from-above.mp4' },
  { key: 'teapotTwoPeople', src: '/video-options/teapot-two-people.mp4' },
  { key: 'sofaConversation', src: '/video-options/sofa-conversation.mp4' },
  { key: 'pouringTea', src: '/video-options/pouring-tea.mp4' },
] as const;

export function videoPickerRequested(search = window.location.search): boolean {
  return new URLSearchParams(search).has('videos');
}
