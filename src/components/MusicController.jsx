import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Bell, BellOff, Music, Pause, Volume2, VolumeX } from 'lucide-react';
import { setSfxMuted } from '../utils/sfx.js';

const DEFAULT_MUSIC_SRC = '/assets/aistudio/nastelbom-background-music-602454_6fcb629b.mp3';

/**
 * Persistent background music and SFX mute controller.
 * Attempts playback by default on mount, auto-resumes on first user gesture
 * if browser autoplay policy requires interaction, and loops continuously
 * across all scenes without restarting.
 */
const MusicController = forwardRef(function MusicController(
  { src = DEFAULT_MUSIC_SRC },
  ref
) {
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [isSfxMuted, setIsSfxMutedState] = useState(false);
  const [hasError, setHasError] = useState(false);

  const attemptPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || hasError || userPausedRef.current) {
      return false;
    }

    try {
      await audio.play();
      setIsPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, [hasError]);

  useImperativeHandle(
    ref,
    () => ({
      startIfNotPlaying: async () => {
        const audio = audioRef.current;
        if (!audio || userPausedRef.current) {
          return false;
        }
        if (!audio.paused) {
          return true;
        }
        return attemptPlay();
      },
    }),
    [attemptPlay]
  );

  // Attempt default autoplay on mount + first-gesture unlock if blocked by browser
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return undefined;
    }

    audio.volume = 0.5;
    audio.loop = true;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleError = () => {
      setHasError(true);
      setIsPlaying(false);
    };
    const handleCanPlay = () => setHasError(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);
    audio.addEventListener('canplaythrough', handleCanPlay);

    // Try immediate playback on load
    attemptPlay();

    const unlockOnFirstInteraction = () => {
      if (!userPausedRef.current && audio.paused) {
        attemptPlay();
      }
    };

    window.addEventListener('pointerdown', unlockOnFirstInteraction, {
      passive: true,
      once: true,
    });
    window.addEventListener('touchstart', unlockOnFirstInteraction, {
      passive: true,
      once: true,
    });
    window.addEventListener('keydown', unlockOnFirstInteraction, {
      passive: true,
      once: true,
    });

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplaythrough', handleCanPlay);
      window.removeEventListener('pointerdown', unlockOnFirstInteraction);
      window.removeEventListener('touchstart', unlockOnFirstInteraction);
      window.removeEventListener('keydown', unlockOnFirstInteraction);
    };
  }, [attemptPlay]);

  const handleTogglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (hasError) {
      setHasError(false);
      audio.load();
    }

    if (audio.paused) {
      userPausedRef.current = false;
      await attemptPlay();
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMusicMute = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const nextMuted = !isMusicMuted;
    audio.muted = nextMuted;
    setIsMusicMuted(nextMuted);
  };

  const handleToggleSfxMute = () => {
    const nextMuted = !isSfxMuted;
    setSfxMuted(nextMuted);
    setIsSfxMutedState(nextMuted);
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop autoPlay preload="auto" />

      <div
        className="fixed top-3.5 right-3.5 sm:top-5 sm:right-5 z-40 flex items-center gap-1.5"
        role="region"
        aria-label="Audio controls"
      >
        {/* Play / Pause Music */}
        <button
          type="button"
          onClick={handleTogglePlayback}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 py-2 text-[11px] tracking-wider uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 border border-[#D6B978]/25 bg-[#0B0E16]/75 backdrop-blur-md text-[#D9DEE9]/85 hover:text-[#E6C98E] hover:border-[#D6B978]/55 rounded-xs"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 text-[#E6C98E]" strokeWidth={1.8} />
          ) : (
            <Music className="w-3.5 h-3.5 text-[#D6B978]/85" strokeWidth={1.8} />
          )}
          <span className="hidden sm:inline">
            {isPlaying ? 'Music On' : 'Play'}
          </span>
        </button>

        {/* Mute / Unmute Music */}
        <button
          type="button"
          onClick={handleToggleMusicMute}
          aria-label={isMusicMuted ? 'Unmute background music' : 'Mute background music'}
          title={isMusicMuted ? 'Unmute music' : 'Mute music'}
          className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2 cursor-pointer transition-colors duration-200 border border-[#D6B978]/25 bg-[#0B0E16]/75 backdrop-blur-md text-[#D9DEE9]/85 hover:text-[#E6C98E] hover:border-[#D6B978]/55 rounded-xs"
        >
          {isMusicMuted ? (
            <VolumeX className="w-4 h-4 text-[#D9DEE9]/50" strokeWidth={1.8} />
          ) : (
            <Volume2 className="w-4 h-4 text-[#E6C98E]" strokeWidth={1.8} />
          )}
        </button>

        {/* Mute / Unmute Sound Effects */}
        <button
          type="button"
          onClick={handleToggleSfxMute}
          aria-label={isSfxMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          title={isSfxMuted ? 'Unmute SFX' : 'Mute SFX'}
          className="inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] px-2.5 py-2 text-[11px] tracking-wider uppercase cursor-pointer transition-colors duration-200 border border-[#D6B978]/25 bg-[#0B0E16]/75 backdrop-blur-md text-[#D9DEE9]/85 hover:text-[#E6C98E] hover:border-[#D6B978]/55 rounded-xs"
        >
          {isSfxMuted ? (
            <BellOff className="w-3.5 h-3.5 text-[#D9DEE9]/50" strokeWidth={1.8} />
          ) : (
            <Bell className="w-3.5 h-3.5 text-[#E6C98E]" strokeWidth={1.8} />
          )}
          <span className="hidden md:inline">SFX</span>
        </button>
      </div>
    </>
  );
});

export default MusicController;
