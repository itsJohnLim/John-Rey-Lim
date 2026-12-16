import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface HeroDot {
  id: number;
  positionClass: string;
  popupOffsetClass?: string;
  driftX: number;
  driftY: number;
  duration: number;
  delay: number;
  reviewImage: string;
  reviewAudio?: string;
  label: string;
}

const BASE = import.meta.env.BASE_URL;
const REVIEW_1_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T19_36_12_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_56d16b44.mp3`;
const REVIEW_2_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T19_39_34_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_d2fd7d00.mp3`;
const REVIEW_3_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T19_58_31_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_4b0ae95e.mp3`;
const REVIEW_4_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T20_34_17_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_1c12f1c7.mp3`;
const REVIEW_5_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T20_35_15_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_3472b82f.mp3`;
const REVIEW_6_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T20_35_53_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_816eef24.mp3`;
const REVIEW_7_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T20_36_37_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_7fe1c0f4.mp3`;
const REVIEW_8_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T20_37_08_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_1650efdb.mp3`;
const REVIEW_9_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T20_37_49_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_e9313ec5.mp3`;
const REVIEW_10_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T20_38_23_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_f32eaa63.mp3`;
const REVIEW_11_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T20_39_01_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_0f5cad48.mp3`;
const REVIEW_12_AUDIO_SRC = `${BASE}assets/aistudio/ElevenLabs_2026-12-16T20_39_43_David_-_Real_and_Laid_Back_pvc_s50_sim75_v4_1c362b16.mp3`;

const HERO_DOTS: HeroDot[] = [
  {
    id: 1,
    positionClass: 'top-[38%] left-[14.8%]',
    popupOffsetClass: '-translate-x-[38%]',
    driftX: 3,
    driftY: -6,
    duration: 4.4,
    delay: 0.1,
    reviewImage: `${BASE}assets/aistudio/1_da0d480a.PNG`,
    reviewAudio: REVIEW_1_AUDIO_SRC,
    label: 'Client review 1 — Format a Book for Print',
  },
  {
    id: 2,
    positionClass: 'top-[35%] left-[21%] sm:top-[40.5%] sm:left-[22%]',
    driftX: -3,
    driftY: -7,
    duration: 5.1,
    delay: 0.5,
    reviewImage: `${BASE}assets/aistudio/2_2a3be5c4.png`,
    reviewAudio: REVIEW_2_AUDIO_SRC,
    label: 'Client review 2 — Convert PDF to KDP or EPUB',
  },
  {
    id: 3,
    positionClass: 'top-[49%] left-[12.6%]',
    popupOffsetClass: '-translate-x-[35%]',
    driftX: 4,
    driftY: -5,
    duration: 4.8,
    delay: 0.9,
    reviewImage: `${BASE}assets/aistudio/3_6133b4f0.png`,
    reviewAudio: REVIEW_3_AUDIO_SRC,
    label: 'Client review 3 — Upwork Client',
  },
  {
    id: 4,
    positionClass: 'top-[47.5%] left-[17.2%]',
    popupOffsetClass: '-translate-x-[42%]',
    driftX: -2,
    driftY: -6,
    duration: 5.4,
    delay: 0.3,
    reviewImage: `${BASE}assets/aistudio/4_8582e994.png`,
    reviewAudio: REVIEW_4_AUDIO_SRC,
    label: 'Client review 4 — Fantasy Book Formatted for IngramSpark',
  },
  {
    id: 5,
    positionClass: 'top-[46%] left-[21%] sm:top-[53.5%] sm:left-[22%]',
    driftX: 3,
    driftY: -7,
    duration: 4.6,
    delay: 1.1,
    reviewImage: `${BASE}assets/aistudio/5_34c5f57f.png`,
    reviewAudio: REVIEW_5_AUDIO_SRC,
    label: 'Client review 5 — Format Pages Document for Book Printing',
  },
  {
    id: 6,
    positionClass: 'top-[43%] left-[26%] sm:top-[50%] sm:left-[26.8%]',
    driftX: -4,
    driftY: -5,
    duration: 5.2,
    delay: 0.7,
    reviewImage: `${BASE}assets/aistudio/6_f15f546e.png`,
    reviewAudio: REVIEW_6_AUDIO_SRC,
    label: 'Client review 6 — 15 Books',
  },
  {
    id: 7,
    positionClass: 'top-[47%] left-[31.5%] sm:top-[54.5%] sm:left-[32.4%]',
    driftX: -3,
    driftY: -6,
    duration: 4.9,
    delay: 1.4,
    reviewImage: `${BASE}assets/aistudio/7_690167b8.png`,
    reviewAudio: REVIEW_7_AUDIO_SRC,
    label: 'Client review 7 — Formatting Books for PDF',
  },
  {
    id: 8,
    positionClass: 'top-[58%] left-[17.2%]',
    popupOffsetClass: '-translate-x-[42%]',
    driftX: 3,
    driftY: -5,
    duration: 5.5,
    delay: 0.2,
    reviewImage: `${BASE}assets/aistudio/8_5a5cdf12.png`,
    reviewAudio: REVIEW_8_AUDIO_SRC,
    label: 'Client review 8 — Typing Legal Descriptions',
  },
  {
    id: 9,
    positionClass: 'top-[52%] left-[26.8%] sm:top-[60.5%] sm:left-[27.6%]',
    driftX: -3,
    driftY: -6,
    duration: 4.7,
    delay: 0.8,
    reviewImage: `${BASE}assets/aistudio/9_ea39284b.png`,
    reviewAudio: REVIEW_9_AUDIO_SRC,
    label: 'Client review 9 — Admin Task',
  },
  {
    id: 10,
    positionClass: 'top-[55.5%] left-[21%] sm:top-[64.5%] sm:left-[22%]',
    driftX: 2,
    driftY: -5,
    duration: 5.3,
    delay: 1.2,
    reviewImage: `${BASE}assets/aistudio/10_54e20e35.png`,
    reviewAudio: REVIEW_10_AUDIO_SRC,
    label: 'Client review 10 — Transcribing a Document',
  },
  {
    id: 11,
    positionClass: 'top-[59.5%] left-[24.8%] sm:top-[69.5%] sm:left-[25.6%]',
    driftX: -2,
    driftY: -6,
    duration: 4.5,
    delay: 0.4,
    reviewImage: `${BASE}assets/aistudio/11_fe6335f2.png`,
    reviewAudio: REVIEW_11_AUDIO_SRC,
    label: 'Client review 11 — Upwork Client',
  },
  {
    id: 12,
    positionClass: 'top-[59.5%] left-[29.8%] sm:top-[69.5%] sm:left-[30.2%]',
    driftX: 3,
    driftY: -5,
    duration: 5.0,
    delay: 1.0,
    reviewImage: `${BASE}assets/aistudio/12_452e3b8b.png`,
    reviewAudio: REVIEW_12_AUDIO_SRC,
    label: 'Client review 12 — Quick Data Entry Job',
  },
];

export function FloatingHeroDots() {
  const [activeDotId, setActiveDotId] = useState<number | null>(null);
  const audioCacheRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);

  const stopReviewAudio = () => {
    const audio = activeAudioRef.current;
    if (!audio) return;
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch {
      // Ignore if metadata not loaded yet
    }
    activeAudioRef.current = null;
  };

  const playReviewAudio = (src: string) => {
    stopReviewAudio();
    let audio = audioCacheRef.current.get(src);
    if (!audio) {
      audio = new Audio(src);
      audio.preload = 'auto';
      audioCacheRef.current.set(src, audio);
    }
    audio.volume = 1;
    try {
      audio.currentTime = 0;
    } catch {
      // Ignore if metadata not loaded yet
    }
    activeAudioRef.current = audio;
    void audio.play().catch(() => {});
  };

  useEffect(() => {
    const cache = audioCacheRef.current;
    HERO_DOTS.forEach((dot) => {
      if (!dot.reviewAudio || cache.has(dot.reviewAudio)) return;
      const audio = new Audio(dot.reviewAudio);
      audio.preload = 'auto';
      cache.set(dot.reviewAudio, audio);
    });

    return () => {
      cache.forEach((audio) => {
        audio.pause();
        audio.src = '';
      });
      cache.clear();
      activeAudioRef.current = null;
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
    <div
      aria-label="Client reviews"
      className={`pointer-events-none absolute inset-0 hidden lg:block ${
        activeDotId !== null ? 'z-[45]' : 'z-[35]'
      }`}
    >
      {HERO_DOTS.map((dot) => {
        const isActive = activeDotId === dot.id;
        return (
          <div
            key={dot.id}
            className={`pointer-events-auto absolute ${dot.positionClass} ${
              isActive ? 'z-50' : 'z-10'
            }`}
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
                  className={`pointer-events-none absolute bottom-full left-1/2 -mb-[88px] w-[620px] origin-bottom xl:-mb-28 xl:w-[700px] ${
                    dot.popupOffsetClass ?? '-translate-x-[56%]'
                  }`}
                >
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
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{
                  opacity: isActive ? 1 : [0.82, 1, 0.82],
                  scale: isActive ? 1.35 : [1, 1.15, 1],
                  x: [0, dot.driftX, 0],
                  y: [0, dot.driftY, 0],
                }}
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
          </div>
        );
      })}
    </div>
  );
}
