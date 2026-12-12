import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const AUDIO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Always_with_me_Spirited_Away_OST_Soundtrack_391fe9fb.mp3`;
const LOW_TARGET_VOLUME = 0.14;

interface AmbientMusicProps {
  suspended?: boolean;
}

export function AmbientMusic({ suspended = false }: AmbientMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);
  const suspendedRef = useRef(suspended);
  const fadeRafRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [awaitingInteraction, setAwaitingInteraction] = useState(false);

  suspendedRef.current = suspended;

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audioRef.current = audio;

    const fadeVolumeTo = (target: number, durationMs = 1100) => {
      if (fadeRafRef.current) window.cancelAnimationFrame(fadeRafRef.current);
      const startVol = audio.volume;
      const startTime = performance.now();

      const step = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - startTime) / durationMs));
        audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * t));
        if (t < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        }
      };
      fadeRafRef.current = window.requestAnimationFrame(step);
    };

    const tryStart = async () => {
      if (userPausedRef.current || suspendedRef.current) return;
      try {
        await audio.play();
        setIsPlaying(true);
        setAwaitingInteraction(false);
        fadeVolumeTo(LOW_TARGET_VOLUME);
      } catch {
        // Browser blocked autoplay before first gesture
        setIsPlaying(false);
        setAwaitingInteraction(true);
      }
    };

    const onFirstGesture = () => {
      if (userPausedRef.current || suspendedRef.current || !audio.paused) return;
      void tryStart();
    };

    const gestureEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'keydown',
      'touchstart',
    ];
    gestureEvents.forEach((evt) =>
      window.addEventListener(evt, onFirstGesture, { passive: true }),
    );

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    void tryStart();

    return () => {
      if (fadeRafRef.current) window.cancelAnimationFrame(fadeRafRef.current);
      gestureEvents.forEach((evt) => window.removeEventListener(evt, onFirstGesture));
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (suspended) {
      audio.pause();
    } else if (!userPausedRef.current && audio.paused) {
      audio.volume = LOW_TARGET_VOLUME;
      void audio.play().catch(() => {});
    }
  }, [suspended]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      try {
        audio.volume = LOW_TARGET_VOLUME;
        await audio.play();
        setIsPlaying(true);
        setAwaitingInteraction(false);
      } catch {
        setIsPlaying(false);
      }
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      setAwaitingInteraction(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void toggleMusic()}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      aria-pressed={isPlaying}
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/75 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA]/85 backdrop-blur-md transition-colors duration-200 hover:border-[#D7E2EA]/50 hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
    >
      {isPlaying ? (
        <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#D7E2EA]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 shrink-0 text-[#D7E2EA]/60" aria-hidden="true" />
      )}
      <span>
        {isPlaying ? 'Music On' : awaitingInteraction ? 'Play Music' : 'Music Off'}
      </span>
    </button>
  );
}
