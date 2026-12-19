import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface HeroDot {
  id: number;
  leftPct: number;
  topPct: number;
  pourOrder: number;
  popupOffsetClass?: string;
  driftX: number;
  driftY: number;
  duration: number;
  delay: number;
  reviewImage: string;
  reviewAudio?: string;
  label: string;
}

interface DotTrajectory {
  bellyX: number;
  bellyY: number;
  mouthX: number;
  mouthY: number;
}

interface FloatingHeroDotsProps {
  ready?: boolean;
}

const BASE = import.meta.env.BASE_URL;
const REVIEWS_JAR_SRC = `${BASE}assets/aistudio/I_have_enjoyed_working_with_John._I_will_definitely_be_hiring_him_again___3__7299fc6a.png`;
const VERIFIED_BADGE_SRC = `${BASE}assets/aistudio/review_verified_badge.png`;
const REVIEW_1_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_1.mp3`;
const REVIEW_2_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_2.mp3`;
const REVIEW_3_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_3.mp3`;
const REVIEW_4_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_4.mp3`;
const REVIEW_5_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_5.mp3`;
const REVIEW_6_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_6.mp3`;
const REVIEW_7_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_7.mp3`;
const REVIEW_8_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_8.mp3`;
const REVIEW_9_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_9.mp3`;
const REVIEW_10_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_10.mp3`;
const REVIEW_11_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_11.mp3`;
const REVIEW_12_AUDIO_SRC = `${BASE}assets/aistudio/review_audio_12.mp3`;

const HERO_DOTS: HeroDot[] = [
  {
    id: 1,
    leftPct: 14.8,
    topPct: 38,
    pourOrder: 11,
    popupOffsetClass: '-translate-x-[30%]',
    driftX: 3,
    driftY: -6,
    duration: 4.4,
    delay: 0.1,
    reviewImage: `${BASE}assets/aistudio/review_card_1.webp`,
    reviewAudio: REVIEW_1_AUDIO_SRC,
    label: 'Client review 1 — Format a Book for Print',
  },
  {
    id: 2,
    leftPct: 22,
    topPct: 40.5,
    pourOrder: 9,
    driftX: -3,
    driftY: -7,
    duration: 5.1,
    delay: 0.5,
    reviewImage: `${BASE}assets/aistudio/review_card_2.webp`,
    reviewAudio: REVIEW_2_AUDIO_SRC,
    label: 'Client review 2 — Convert PDF to KDP or EPUB',
  },
  {
    id: 3,
    leftPct: 12.6,
    topPct: 49,
    pourOrder: 10,
    popupOffsetClass: '-translate-x-[24%]',
    driftX: 4,
    driftY: -5,
    duration: 4.8,
    delay: 0.9,
    reviewImage: `${BASE}assets/aistudio/review_card_3.webp`,
    reviewAudio: REVIEW_3_AUDIO_SRC,
    label: 'Client review 3 — Upwork Client',
  },
  {
    id: 4,
    leftPct: 17.2,
    topPct: 47.5,
    pourOrder: 8,
    popupOffsetClass: '-translate-x-[34%]',
    driftX: -2,
    driftY: -6,
    duration: 5.4,
    delay: 0.3,
    reviewImage: `${BASE}assets/aistudio/review_card_4.webp`,
    reviewAudio: REVIEW_4_AUDIO_SRC,
    label: 'Client review 4 — Fantasy Book Formatted for IngramSpark',
  },
  {
    id: 5,
    leftPct: 22,
    topPct: 53.5,
    pourOrder: 7,
    driftX: 3,
    driftY: -7,
    duration: 4.6,
    delay: 1.1,
    reviewImage: `${BASE}assets/aistudio/review_card_5.webp`,
    reviewAudio: REVIEW_5_AUDIO_SRC,
    label: 'Client review 5 — Format Pages Document for Book Printing',
  },
  {
    id: 6,
    leftPct: 26.8,
    topPct: 50,
    pourOrder: 6,
    driftX: -4,
    driftY: -5,
    duration: 5.2,
    delay: 0.7,
    reviewImage: `${BASE}assets/aistudio/review_card_6.webp`,
    reviewAudio: REVIEW_6_AUDIO_SRC,
    label: 'Client review 6 — 15 Books',
  },
  {
    id: 7,
    leftPct: 32.4,
    topPct: 54.5,
    pourOrder: 4,
    driftX: -3,
    driftY: -6,
    duration: 4.9,
    delay: 1.4,
    reviewImage: `${BASE}assets/aistudio/review_card_7.webp`,
    reviewAudio: REVIEW_7_AUDIO_SRC,
    label: 'Client review 7 — Formatting Books for PDF',
  },
  {
    id: 8,
    leftPct: 17.2,
    topPct: 58,
    pourOrder: 5,
    popupOffsetClass: '-translate-x-[34%]',
    driftX: 3,
    driftY: -5,
    duration: 5.5,
    delay: 0.2,
    reviewImage: `${BASE}assets/aistudio/review_card_8.webp`,
    reviewAudio: REVIEW_8_AUDIO_SRC,
    label: 'Client review 8 — Typing Legal Descriptions',
  },
  {
    id: 9,
    leftPct: 27.6,
    topPct: 60.5,
    pourOrder: 3,
    driftX: -3,
    driftY: -6,
    duration: 4.7,
    delay: 0.8,
    reviewImage: `${BASE}assets/aistudio/review_card_9.webp`,
    reviewAudio: REVIEW_9_AUDIO_SRC,
    label: 'Client review 9 — Admin Task',
  },
  {
    id: 10,
    leftPct: 22,
    topPct: 64.5,
    pourOrder: 2,
    driftX: 2,
    driftY: -5,
    duration: 5.3,
    delay: 1.2,
    reviewImage: `${BASE}assets/aistudio/review_card_10.webp`,
    reviewAudio: REVIEW_10_AUDIO_SRC,
    label: 'Client review 10 — Transcribing a Document',
  },
  {
    id: 11,
    leftPct: 25.6,
    topPct: 69.5,
    pourOrder: 1,
    driftX: -2,
    driftY: -6,
    duration: 4.5,
    delay: 0.4,
    reviewImage: `${BASE}assets/aistudio/review_card_11.webp`,
    reviewAudio: REVIEW_11_AUDIO_SRC,
    label: 'Client review 11 — Upwork Client',
  },
  {
    id: 12,
    leftPct: 30.2,
    topPct: 69.5,
    pourOrder: 0,
    driftX: 3,
    driftY: -5,
    duration: 5.0,
    delay: 1.0,
    reviewImage: `${BASE}assets/aistudio/review_card_12.webp`,
    reviewAudio: REVIEW_12_AUDIO_SRC,
    label: 'Client review 12 — Quick Data Entry Job',
  },
];

// Normalized positions inside the 2000x1414 jar image (jar body spans x: 0.305..0.666, y: 0.232..0.703)
const JAR_BELLY_OFFSETS: ReadonlyArray<[number, number]> = [
  [0.42, 0.44],
  [0.46, 0.42],
  [0.49, 0.46],
  [0.44, 0.49],
  [0.48, 0.43],
  [0.43, 0.46],
  [0.47, 0.5],
  [0.51, 0.45],
  [0.45, 0.41],
  [0.5, 0.49],
  [0.43, 0.51],
  [0.48, 0.47],
];

const REVIEW_AUDIO_URLS: string[] = HERO_DOTS.map((d) => d.reviewAudio).filter(
  (src): src is string => Boolean(src),
);

const REVIEW_IMAGE_URLS: string[] = HERO_DOTS.map((d) => d.reviewImage);
const preloadedImages: HTMLImageElement[] = [];

const rawBufferCache = new Map<string, ArrayBuffer>();
const decodedBufferCache = new Map<string, AudioBuffer>();
const blobUrlCache = new Map<string, string>();
const inFlightFetches = new Map<string, Promise<ArrayBuffer | null>>();
let sharedAudioCtx: AudioContext | null = null;
let preloadStarted = false;
let imagePreloadStarted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
  }
  return sharedAudioCtx;
}

async function decodeIntoCache(src: string, raw: ArrayBuffer): Promise<AudioBuffer | null> {
  if (decodedBufferCache.has(src)) {
    return decodedBufferCache.get(src)!;
  }
  const ctx = getAudioContext();
  if (!ctx) return null;
  try {
    const decoded = await ctx.decodeAudioData(raw.slice(0));
    decodedBufferCache.set(src, decoded);
    return decoded;
  } catch {
    return null;
  }
}

function fetchAndCacheAudio(src: string): Promise<ArrayBuffer | null> {
  const existingRaw = rawBufferCache.get(src);
  if (existingRaw) return Promise.resolve(existingRaw);

  const pending = inFlightFetches.get(src);
  if (pending) return pending;

  const task = fetch(src, { cache: 'force-cache' })
    .then((res) => {
      if (!res.ok) throw new Error('Audio fetch failed');
      return res.arrayBuffer();
    })
    .then((buf) => {
      rawBufferCache.set(src, buf);
      if (!blobUrlCache.has(src)) {
        const blobUrl = URL.createObjectURL(new Blob([buf], { type: 'audio/mpeg' }));
        blobUrlCache.set(src, blobUrl);
      }
      if (sharedAudioCtx) {
        void decodeIntoCache(src, buf);
      }
      return buf;
    })
    .catch(() => null)
    .finally(() => {
      inFlightFetches.delete(src);
    });

  inFlightFetches.set(src, task);
  return task;
}

function warmReviewImages() {
  if (imagePreloadStarted || typeof window === 'undefined') return;
  imagePreloadStarted = true;
  REVIEW_IMAGE_URLS.forEach((src) => {
    const img = new Image();
    img.src = src;
    preloadedImages.push(img);
    if (typeof img.decode === 'function') {
      void img.decode().catch(() => {});
    }
  });
}

function warmReviewAudioAssets() {
  if (preloadStarted || typeof window === 'undefined') return;
  preloadStarted = true;
  REVIEW_AUDIO_URLS.forEach((src) => {
    void fetchAndCacheAudio(src);
  });
}

// Immediately warm desktop review images & audio bytes on initial page load
if (typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches) {
  warmReviewImages();
  warmReviewAudioAssets();
}

export function FloatingHeroDots({ ready = true }: FloatingHeroDotsProps) {
  const [activeDotId, setActiveDotId] = useState<number | null>(null);
  const [trajectories, setTrajectories] = useState<Record<number, DotTrajectory> | null>(null);
  const jarBoxRef = useRef<HTMLDivElement | null>(null);
  const dotsOverlayRef = useRef<HTMLDivElement | null>(null);
  const htmlAudioCacheRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const activeHtmlAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeSourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const playRequestIdRef = useRef(0);
  const reducedMotion = useReducedMotion();

  const stopReviewAudio = () => {
    playRequestIdRef.current += 1;

    const source = activeSourceNodeRef.current;
    if (source) {
      try {
        source.stop();
        source.disconnect();
      } catch {
        // Ignore already stopped source nodes
      }
      activeSourceNodeRef.current = null;
    }

    const htmlAudio = activeHtmlAudioRef.current;
    if (htmlAudio) {
      htmlAudio.pause();
      try {
        htmlAudio.currentTime = 0;
      } catch {
        // Ignore if metadata not loaded yet
      }
      activeHtmlAudioRef.current = null;
    }
  };

  const playWithHtmlAudio = (src: string, reqId: number) => {
    if (reqId !== playRequestIdRef.current) return;
    const playUrl = blobUrlCache.get(src) ?? src;
    let audio = htmlAudioCacheRef.current.get(src);
    if (!audio || (blobUrlCache.has(src) && audio.src !== playUrl)) {
      audio = new Audio(playUrl);
      audio.preload = 'auto';
      htmlAudioCacheRef.current.set(src, audio);
    }
    audio.volume = 1;
    try {
      audio.currentTime = 0;
    } catch {
      // Ignore if metadata not loaded yet
    }
    activeHtmlAudioRef.current = audio;
    void audio.play().catch(() => {});
  };

  const playReviewAudio = (src: string) => {
    stopReviewAudio();
    const reqId = playRequestIdRef.current;

    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    // Fast path: decoded PCM AudioBuffer already in RAM and AudioContext is active
    const cachedDecoded = decodedBufferCache.get(src);
    if (ctx && cachedDecoded && ctx.state === 'running') {
      const source = ctx.createBufferSource();
      source.buffer = cachedDecoded;
      source.connect(ctx.destination);
      source.onended = () => {
        if (activeSourceNodeRef.current === source) {
          activeSourceNodeRef.current = null;
        }
      };
      activeSourceNodeRef.current = source;
      source.start(0);
      return;
    }

    // Play immediately from preloaded RAM blob URL (0ms network latency)
    playWithHtmlAudio(src, reqId);

    // Warm/decode in background so subsequent replays use instant PCM AudioBuffer
    const cachedRaw = rawBufferCache.get(src);
    if (cachedRaw) {
      if (ctx) {
        void decodeIntoCache(src, cachedRaw);
      }
      return;
    }

    void fetchAndCacheAudio(src).then((raw) => {
      if (raw && ctx) {
        void decodeIntoCache(src, raw);
      }
    });
  };

  useLayoutEffect(() => {
    const measureTrajectories = () => {
      const jarEl = jarBoxRef.current;
      const overlayEl = dotsOverlayRef.current;
      if (!jarEl || !overlayEl) return;

      const jarRect = jarEl.getBoundingClientRect();
      const overlayRect = overlayEl.getBoundingClientRect();
      if (jarRect.width === 0 || overlayRect.width === 0) return;

      const mouthAbsX = jarRect.left + jarRect.width * 0.6;
      const mouthAbsY = jarRect.top + jarRect.height * 0.58;

      const next: Record<number, DotTrajectory> = {};
      HERO_DOTS.forEach((dot, idx) => {
        const [bxRatio, byRatio] = JAR_BELLY_OFFSETS[idx % JAR_BELLY_OFFSETS.length];
        const bellyAbsX = jarRect.left + jarRect.width * bxRatio;
        const bellyAbsY = jarRect.top + jarRect.height * byRatio;

        const targetAbsX = overlayRect.left + (overlayRect.width * dot.leftPct) / 100;
        const targetAbsY = overlayRect.top + (overlayRect.height * dot.topPct) / 100;

        next[dot.id] = {
          bellyX: Math.round(bellyAbsX - targetAbsX),
          bellyY: Math.round(bellyAbsY - targetAbsY),
          mouthX: Math.round(mouthAbsX - targetAbsX),
          mouthY: Math.round(mouthAbsY - targetAbsY),
        };
      });

      setTrajectories(next);
    };

    measureTrajectories();
    window.addEventListener('resize', measureTrajectories, { passive: true });
    return () => window.removeEventListener('resize', measureTrajectories);
  }, [ready]);

  useEffect(() => {
    warmReviewImages();
    warmReviewAudioAssets();

    // Unlock Web Audio & decode all fetched buffers silently on first user gesture
    const unlockAndDecodeAll = () => {
      const ctx = getAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      REVIEW_AUDIO_URLS.forEach((src) => {
        const raw = rawBufferCache.get(src);
        if (raw) {
          void decodeIntoCache(src, raw);
        } else {
          void fetchAndCacheAudio(src).then((buf) => {
            if (buf) void decodeIntoCache(src, buf);
          });
        }
      });
    };

    const gestureEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'keydown',
      'touchstart',
    ];
    gestureEvents.forEach((evt) =>
      window.addEventListener(evt, unlockAndDecodeAll, { passive: true, once: true }),
    );

    const htmlCache = htmlAudioCacheRef.current;
    return () => {
      gestureEvents.forEach((evt) =>
        window.removeEventListener(evt, unlockAndDecodeAll),
      );
      stopReviewAudio();
      htmlCache.forEach((audio) => {
        audio.pause();
        audio.src = '';
      });
      htmlCache.clear();
    };
  }, []);

  useEffect(() => {
    if (activeDotId === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDotId(null);
        stopReviewAudio();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDotId]);

  const activateDot = (dot: HeroDot) => {
    if (activeDotId === dot.id) return;
    setActiveDotId(dot.id);
    if (dot.reviewAudio) {
      playReviewAudio(dot.reviewAudio);
    } else {
      stopReviewAudio();
    }
  };

  const deactivateDot = (dotId: number) => {
    setActiveDotId((prev) => {
      if (prev !== dotId) return prev;
      stopReviewAudio();
      return null;
    });
  };

  return (
    <>
      {/* Tilted REVIEW DUST Glass Jar pouring out the review dots (desktop only) */}
      <div
        ref={jarBoxRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[10.5%] -left-[7.2vw] z-20 hidden aspect-[2000/1414] w-[clamp(300px,34vw,500px)] select-none lg:block"
      >
        <motion.img
          src={REVIEWS_JAR_SRC}
          alt=""
          draggable={false}
          initial={
            reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, rotate: 6 }
          }
          animate={
            ready
              ? reducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1,
                    y: [0, -5, 0],
                    rotate: [0, -2.2, 0],
                  }
              : { opacity: 0, scale: 0.9, rotate: 6 }
          }
          transition={{
            opacity: { duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] },
            y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1.6 },
            rotate: {
              duration: 6.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.6,
            },
          }}
          className="h-full w-full object-contain"
        />
      </div>

      <div
        ref={dotsOverlayRef}
        aria-label="Client reviews"
        className={`pointer-events-none absolute inset-0 hidden lg:block ${
          activeDotId !== null ? 'z-[45]' : 'z-[35]'
        }`}
      >
        {HERO_DOTS.map((dot) => {
          const isActive = activeDotId === dot.id;
          const traj = trajectories?.[dot.id];
          const canAnimate = ready && traj !== undefined;
          const pourDelay = 0.28 + dot.pourOrder * 0.085;

          return (
            <div
              key={dot.id}
              style={{ left: `${dot.leftPct}%`, top: `${dot.topPct}%` }}
              className={`absolute ${isActive ? 'z-50' : 'z-10'}`}
            >
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 1, scale: 1, x: 0, y: 0 }
                    : { opacity: 0, scale: 0.55, x: 0, y: 0 }
                }
                animate={
                  canAnimate
                    ? reducedMotion
                      ? { opacity: 1, scale: 1, x: 0, y: 0 }
                      : {
                          opacity: [0, 1, 1, 1],
                          scale: [0.55, 0.85, 0.95, 1],
                          x: [traj.bellyX, traj.bellyX, traj.mouthX, 0],
                          y: [traj.bellyY, traj.bellyY, traj.mouthY, 0],
                        }
                    : { opacity: 0, scale: 0.55 }
                }
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 1.35,
                        delay: pourDelay,
                        times: [0, 0.22, 0.48, 1],
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                className={
                  canAnimate
                    ? 'pointer-events-auto relative'
                    : 'pointer-events-none relative'
                }
                onMouseEnter={() => activateDot(dot)}
                onMouseLeave={() => deactivateDot(dot.id)}
              >
                {/* Hover / Focus Review Thought-Bubble */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.94 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className={`pointer-events-none absolute bottom-full left-1/2 mb-3 w-[420px] origin-bottom xl:w-[480px] ${
                        dot.popupOffsetClass ?? '-translate-x-1/2'
                      }`}
                    >
                      <div className="relative w-full">
                        <img
                          src={dot.reviewImage}
                          alt={dot.label}
                          draggable={false}
                          className="h-auto w-full select-none object-contain"
                          style={{
                            filter:
                              'drop-shadow(0 0 1.5px rgba(212, 255, 63, 0.8)) drop-shadow(0 12px 26px rgba(0, 0, 0, 0.88))',
                          }}
                        />
                        <img
                          src={VERIFIED_BADGE_SRC}
                          alt="UpWork Verified Review — John Rey L."
                          draggable={false}
                          className="pointer-events-none absolute right-[2.5%] bottom-[3.2%] h-auto w-[58%] select-none object-contain"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Small Floating Green Dot Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    if (isActive) {
                      setActiveDotId(null);
                      stopReviewAudio();
                    } else {
                      setActiveDotId(dot.id);
                      if (dot.reviewAudio) {
                        playReviewAudio(dot.reviewAudio);
                      } else {
                        stopReviewAudio();
                      }
                    }
                  }}
                  onFocus={() => activateDot(dot)}
                  onBlur={() => deactivateDot(dot.id)}
                  aria-label={dot.label}
                  aria-expanded={isActive}
                  className="group -m-2.5 flex cursor-pointer items-center justify-center rounded-full bg-transparent p-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4FF3F]"
                >
                  <motion.span
                    animate={
                      reducedMotion
                        ? { opacity: 1, scale: 1 }
                        : {
                            opacity: isActive ? 1 : [0.82, 1, 0.82],
                            scale: isActive ? 1.35 : [1, 1.15, 1],
                            x: [0, dot.driftX, 0],
                            y: [0, dot.driftY, 0],
                          }
                    }
                    transition={{
                      opacity: {
                        duration: isActive ? 0.2 : dot.duration,
                        repeat: isActive ? 0 : Infinity,
                        ease: 'easeInOut',
                        delay: isActive ? 0 : dot.delay,
                      },
                      scale: {
                        duration: isActive ? 0.22 : dot.duration,
                        repeat: isActive ? 0 : Infinity,
                        ease: 'easeInOut',
                        delay: isActive ? 0 : dot.delay,
                      },
                      x: {
                        duration: dot.duration * 1.15,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: dot.delay,
                      },
                      y: {
                        duration: dot.duration,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: dot.delay,
                      },
                    }}
                    className={`block h-2 w-2 rounded-full bg-[#D4FF3F] sm:h-2.5 sm:w-2.5 lg:h-3 lg:w-3 ${
                      isActive
                        ? 'shadow-[0_0_16px_rgba(212,255,63,0.95)]'
                        : 'shadow-[0_0_10px_rgba(212,255,63,0.55)]'
                    }`}
                  />
                </button>
              </motion.div>
            </div>
          );
        })}
      </div>
    </>
  );
}
