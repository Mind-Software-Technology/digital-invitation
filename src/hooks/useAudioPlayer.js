import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Custom hook for managing background audio playback + progress state.
 */
export function useAudioPlayer(src) {
  const audioRef = useRef(null);
  const fadeFrameRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.55;
    audio.preload = 'auto';
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleTimeUpdate = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setProgress(audio.currentTime / audio.duration);
      }
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      cancelFade();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [src, cancelFade]);

  const play = useCallback(async ({ fadeInMs = 0 } = {}) => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelFade();
    const targetVolume = 0.55;

    try {
      if (fadeInMs > 0) {
        audio.volume = 0.02;
      } else {
        audio.volume = targetVolume;
      }

      await audio.play();

      if (fadeInMs > 0) {
        const start = performance.now();
        const step = (now) => {
          const elapsed = now - start;
          const t = Math.min(elapsed / fadeInMs, 1);
          const eased = t * t * (3 - 2 * t);
          if (audioRef.current) {
            audioRef.current.volume = 0.02 + (targetVolume - 0.02) * eased;
          }
          if (t < 1 && audioRef.current && !audioRef.current.paused) {
            fadeFrameRef.current = requestAnimationFrame(step);
          } else {
            fadeFrameRef.current = null;
          }
        };
        fadeFrameRef.current = requestAnimationFrame(step);
      }
    } catch (err) {
      console.warn('Audio play blocked:', err.message);
    }
  }, [cancelFade]);

  const pause = useCallback(() => {
    cancelFade();
    audioRef.current?.pause();
  }, [cancelFade]);

  const toggle = useCallback(() => {
    if (audioRef.current?.paused) {
      play();
    } else {
      pause();
    }
  }, [play, pause]);

  const restart = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    play();
  }, [play]);

  return { isPlaying, progress, toggle, play, pause, restart };
}
