import heroMusic from '@/assets/media/gymnopedie-1.mp3';
import heroBackdrop from '@/assets/media/hero-table-blur.jpg';
import heroPoster from '@/assets/media/hero-table-poster.jpg';
import heroVideoMobile from '@/assets/media/hero-table-mobile.mp4';
import heroVideo from '@/assets/media/hero-table.mp4';

/**
 * Hero video and music. Video: Pexels License (free, no credit required, credited anyway).
 * Music: CC BY 3.0, so the credit in the footer is required: keep it if you keep the track.
 */
export const media = {
  heroVideo: {
    src: heroVideo,
    /** Portrait 540×720 crop (~0.15 MB) for phones */
    srcMobile: heroVideoMobile,
    poster: heroPoster,
    /** Tiny pre-blurred frame (320×180, ~2 KB) behind the intro band under the video */
    backdrop: heroBackdrop,
    alt: 'Someone sets a tray with two cups on a small round table between two chairs, ready for a conversation',
    credit: {
      name: 'Cup of Couple',
      url: 'https://www.pexels.com/video/a-person-putting-tray-with-cups-on-the-table-6632880/',
    },
  },
  heroMusic: {
    src: heroMusic,
    title: 'Gymnopédie No. 1',
    composer: 'Erik Satie',
    performer: 'Kevin MacLeod',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    url: 'https://commons.wikimedia.org/wiki/File:Gymnopedie_No._1_(ISRC_USUAN1100787).mp3',
  },
} as const;
