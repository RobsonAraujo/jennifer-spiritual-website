import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { hero } from '@/content/en';
import { mockMatchMedia } from '@/test/matchMedia';
import { Hero } from '../components/Hero';
import {
  HERO_DESKTOP_QUERY,
  HERO_VIDEO_QUERY,
  MUSIC_HINT_DELAY,
  MUSIC_HINT_DURATION,
} from '../components/HeroMedia';
import { VIDEO_OPTIONS } from '../lib/videoOptions';

describe('Hero', () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('has the single page heading and the two calls to action', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(hero.heading.accent);
    expect(screen.getByRole('link', { name: hero.primaryCta })).toHaveAttribute('href', '#book');
    expect(screen.getByRole('link', { name: hero.secondaryCta })).toHaveAttribute(
      'href',
      expect.stringContaining('wa.me/'),
    );
  });

  it('shows only the still image when motion is reduced (no video, no pause button)', () => {
    render(<Hero />);
    expect(screen.queryByTestId('hero-video')).toBeNull();
    expect(screen.queryByRole('button', { name: hero.controls.videoPause })).toBeNull();
  });

  it('plays a muted looping video with a pause control when motion is allowed', async () => {
    mockMatchMedia({ [HERO_VIDEO_QUERY]: true, [HERO_DESKTOP_QUERY]: true });
    render(<Hero />);
    const video = screen.getByTestId('hero-video') as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(video).toHaveAttribute('loop');
    expect(video.getAttribute('src')).not.toMatch(/mobile/);
    await userEvent.click(screen.getByRole('button', { name: hero.controls.videoPause }));
    expect(screen.getByRole('button', { name: hero.controls.videoPlay })).toBeInTheDocument();
  });

  it('gives phones the light portrait cut of the video', () => {
    mockMatchMedia({ [HERO_VIDEO_QUERY]: true, [HERO_DESKTOP_QUERY]: false });
    render(<Hero />);
    expect(screen.getByTestId('hero-video').getAttribute('src')).toMatch(/hero-outdoor-tea-mobile/);
  });

  it('keeps the video comparison hidden on the normal address', () => {
    mockMatchMedia({ [HERO_VIDEO_QUERY]: true, [HERO_DESKTOP_QUERY]: true });
    render(<Hero />);
    expect(screen.queryByTestId('video-picker')).toBeNull();
  });

  it('cycles through the compared videos with ?videos in the address', async () => {
    mockMatchMedia({ [HERO_VIDEO_QUERY]: true, [HERO_DESKTOP_QUERY]: true });
    window.history.replaceState(null, '', '/?videos');
    try {
      render(<Hero />);
      const picker = screen.getByTestId('video-picker');
      expect(picker).toHaveTextContent(`1/${VIDEO_OPTIONS.length}`);
      expect(screen.getByTestId('hero-video').getAttribute('src')).toBe(VIDEO_OPTIONS[0].src);
      await userEvent.click(picker);
      expect(picker).toHaveTextContent(`2/${VIDEO_OPTIONS.length}`);
      expect(screen.getByTestId('hero-video').getAttribute('src')).toBe(VIDEO_OPTIONS[1].src);
    } finally {
      window.history.replaceState(null, '', '/');
    }
  });

  it('never autoplays music: it starts only from the toggle', async () => {
    render(<Hero />);
    const toggle = screen.getByRole('button', { name: hero.controls.musicOn });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    await userEvent.click(toggle);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: hero.controls.musicOff })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('invites people to the music for a few seconds, then steps aside', () => {
    vi.useFakeTimers();
    render(<Hero />);
    const hint = screen.getByTestId('music-hint');
    expect(hint).toHaveAttribute('aria-hidden');
    expect(hint).toHaveAttribute('data-state', 'hidden');
    act(() => vi.advanceTimersByTime(MUSIC_HINT_DELAY));
    expect(hint).toHaveAttribute('data-state', 'shown');
    act(() => vi.advanceTimersByTime(MUSIC_HINT_DURATION));
    expect(hint).toHaveAttribute('data-state', 'hidden');
  });

  it('hides the invitation as soon as the music is turned on', () => {
    vi.useFakeTimers();
    render(<Hero />);
    act(() => vi.advanceTimersByTime(MUSIC_HINT_DELAY));
    fireEvent.click(screen.getByRole('button', { name: hero.controls.musicOn }));
    expect(screen.getByTestId('music-hint')).toHaveAttribute('data-state', 'hidden');
  });
});
