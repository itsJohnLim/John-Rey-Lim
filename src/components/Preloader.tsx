import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const GREETINGS = [
  'Hello',
  'Bonjour',
  'Hola',
  'Ciao',
  'Olá',
  'こんにちは',
  '안녕하세요',
  'Kamusta',
  'Hallå',
  'Guten Tag',
];

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
  const [dimensions, setDimensions] = useState({ width: 1440, height: 900 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions, { passive: true });
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    if (index === GREETINGS.length - 1) {
      const doneTimer = window.setTimeout(() => {
        setVisible(false);
      }, 280);
      return () => window.clearTimeout(doneTimer);
    }

    const delay = index === 0 ? 900 : 150;
    const nextTimer = window.setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, delay);

    return () => window.clearTimeout(nextTimer);
  }, [index, visible, onComplete]);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  const { width, height } = dimensions;
  const curveDepth = Math.min(300, Math.round(height * 0.32));
  const initialPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + curveDepth} 0 ${height} L0 0`;
  const targetPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} L0 0`;

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100vh',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.15 },
          }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-[#141517] select-none"
          aria-label="Intro greeting"
        >
          <motion.p
            key={GREETINGS[index]}
            initial={{ opacity: index === 0 ? 0 : 0.85 }}
            animate={{ opacity: 1 }}
            transition={{ duration: index === 0 ? 0.45 : 0.1 }}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="relative z-10 px-6 text-center text-5xl font-normal tracking-[-0.02em] text-white sm:text-6xl md:text-7xl"
          >
            {GREETINGS[index]}
          </motion.p>

          <svg
            className="pointer-events-none absolute top-0 left-0 h-[calc(100%+300px)] w-full"
            aria-hidden="true"
          >
            <motion.path
              fill="#141517"
              initial={{ d: initialPath }}
              exit={{
                d: targetPath,
                transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.2 },
              }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
