import { Video, VideoOff, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { hero } from '@/content/en';
import { media } from '@/content/media';
import { useMediaQuery } from '@/shared/lib/useMediaQuery';
import { gsap } from '@/shared/motion';

/** The video plays when motion is allowed and data-saver is off; phones get a light portrait cut. */
export const HERO_VIDEO_QUERY = '(prefers-reduced-motion: no-preference)';
export const HERO_DESKTOP_QUERY = '(min-width: 768px)';

const MUSIC_VOLUME = 0.45;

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
 */
export function HeroMedia() {
  const wantsVideo = useMediaQuery(HERO_VIDEO_QUERY) && !prefersSavingData();
  const isDesktop = useMediaQuery(HERO_DESKTOP_QUERY);
  const videoSrc = isDesktop ? media.heroVideo.src : media.heroVideo.srcMobile;
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [videoPaused, setVideoPaused] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (videoPaused) video.pause();
    else void video.play().catch(() => setVideoPaused(true));
  }, [videoPaused, wantsVideo, videoSrc]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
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
          className="absolute inset-0 h-full w-full object-cover object-[28%_35%] md:object-[50%_35%]"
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
            className="absolute inset-0 h-full w-full object-cover object-center md:object-[50%_35%]"
          />
        ) : null}
      </div>
      <span className="sr-only">{media.heroVideo.alt}</span>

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
          className={controlClass}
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
        </button>
      </div>
    </>
  );
}
