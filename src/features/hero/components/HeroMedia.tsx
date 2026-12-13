import { Music2, Video, VideoOff, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { hero } from '@/content/en';
import { media } from '@/content/media';
import { useMediaQuery } from '@/shared/lib/useMediaQuery';
import { gsap, useGSAP, useReducedMotion } from '@/shared/motion';
import { VIDEO_OPTIONS, videoPickerRequested } from '../lib/videoOptions';

/** The video plays when motion is allowed and data-saver is off; phones get a light portrait cut. */
export const HERO_VIDEO_QUERY = '(prefers-reduced-motion: no-preference)';
export const HERO_DESKTOP_QUERY = '(min-width: 768px)';

const MUSIC_VOLUME = 0.45;

/** The music invitation fades in after a short pause on every visit and leaves on its own. */
export const MUSIC_HINT_DELAY = 500;
export const MUSIC_HINT_DURATION = 7000;

function prefersSavingData(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
}

const controlClass =
  // Plain white icons, no circle; the soft shadow keeps them readable on bright sky.
  'inline-flex size-12 cursor-pointer items-center justify-center text-white opacity-90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] transition-opacity hover:opacity-100';

/**
 * Background of the hero: poster image everywhere, a muted looping video where it is
 * cheap and welcome, and opt-in music (browsers never autoplay sound, and they shouldn't).
 * A short invitation under the volume icon helps people find the music.
 */
export function HeroMedia() {
  const wantsVideo = useMediaQuery(HERO_VIDEO_QUERY) && !prefersSavingData();
  const isDesktop = useMediaQuery(HERO_DESKTOP_QUERY);
  const showPicker = isDesktop && wantsVideo && videoPickerRequested();
  const [optionIndex, setOptionIndex] = useState(0);
  const option = VIDEO_OPTIONS[optionIndex] ?? VIDEO_OPTIONS[0];
  const videoSrc = isDesktop
    ? showPicker
      ? option.src
      : media.heroVideo.src
    : media.heroVideo.srcMobile;
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [videoPaused, setVideoPaused] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const musicTouched = useRef(false);
  const hintRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const show = window.setTimeout(() => {
      if (musicTouched.current) return;
      setHintVisible(true);
    }, MUSIC_HINT_DELAY);
    const hide = window.setTimeout(
      () => setHintVisible(false),
      MUSIC_HINT_DELAY + MUSIC_HINT_DURATION,
    );
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  // Fade + slight drop; with reduced motion it simply appears and disappears.
  useGSAP(
    () => {
      gsap.to(hintRef.current, {
        autoAlpha: hintVisible ? 1 : 0,
        y: hintVisible ? 0 : -6,
        duration: reducedMotion ? 0 : hintVisible ? 0.8 : 0.6,
        ease: 'power3.out',
        overwrite: true,
      });
    },
    { dependencies: [hintVisible, reducedMotion] },
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (videoPaused) video.pause();
    else void video.play().catch(() => setVideoPaused(true));
  }, [videoPaused, wantsVideo, videoSrc]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    musicTouched.current = true;
    setHintVisible(false);
    gsap.killTweensOf(audio);
    if (musicOn) {
      setMusicOn(false);
      gsap.to(audio, { volume: 0, duration: 0.8, ease: 'none', onComplete: () => audio.pause() });
      return;
    }
    setMusicOn(true);
    audio.volume = 0;
    audio
      .play()
      .then(() => gsap.to(audio, { volume: MUSIC_VOLUME, duration: 2.5, ease: 'none' }))
      .catch(() => setMusicOn(false));
  };

  return (
    <>
      <div aria-hidden data-speed="-0.35" className="absolute inset-x-0 -top-[5%] h-[110%]">
        <img
          src={media.heroVideo.poster}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[42%_50%] md:object-center"
        />
        {wantsVideo ? (
          <video
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            poster={media.heroVideo.poster}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            data-testid="hero-video"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : null}
      </div>
      <span className="sr-only">{media.heroVideo.alt}</span>

      {showPicker ? (
        <button
          type="button"
          data-testid="video-picker"
          onClick={() => setOptionIndex((i) => (i + 1) % VIDEO_OPTIONS.length)}
          className="bg-ink/70 hover:bg-ink/85 absolute bottom-6 left-6 z-10 cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm"
        >
          {optionIndex + 1}/{VIDEO_OPTIONS.length} · {hero.videoPicker.options[option.key]} ·{' '}
          {hero.videoPicker.next} →
        </button>
      ) : null}

      <audio ref={audioRef} src={media.heroMusic.src} loop preload="none" />

      <div
        role="group"
        aria-label={hero.controls.label}
        className="absolute top-4 right-4 z-10 flex gap-2 md:top-6 md:right-6"
      >
        {wantsVideo ? (
          <button
            type="button"
            className={controlClass}
            onClick={() => setVideoPaused((p) => !p)}
            aria-label={videoPaused ? hero.controls.videoPlay : hero.controls.videoPause}
            title={videoPaused ? hero.controls.videoPlay : hero.controls.videoPause}
          >
            {videoPaused ? (
              <Video aria-hidden className="size-[1.6rem]" strokeWidth={1.6} />
            ) : (
              <VideoOff aria-hidden className="size-[1.6rem]" strokeWidth={1.6} />
            )}
          </button>
        ) : null}
        <button
          type="button"
          className={`${controlClass} relative`}
          aria-pressed={musicOn}
          aria-label={musicOn ? hero.controls.musicOff : hero.controls.musicOn}
          title={musicOn ? hero.controls.musicOff : hero.controls.musicOn}
          onClick={toggleMusic}
        >
          {musicOn ? (
            <Volume2 aria-hidden className="size-[1.6rem]" strokeWidth={1.6} />
          ) : (
            <VolumeX aria-hidden className="size-[1.6rem]" strokeWidth={1.6} />
          )}
          {/* Part of the button, so tapping the invitation starts the music; the button's
              aria-label already says it, so screen readers don't hear it twice. */}
          <span
            ref={hintRef}
            aria-hidden
            data-testid="music-hint"
            data-state={hintVisible ? 'shown' : 'hidden'}
            className="bg-ink/70 invisible absolute top-full right-0 mt-1 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap text-white opacity-0 backdrop-blur-sm"
          >
            <Music2 aria-hidden className="size-4" strokeWidth={1.8} />
            {hero.controls.musicHint}
          </span>
        </button>
      </div>
    </>
  );
}
