import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

interface QuickNavItem {
  label: string;
  targetId: string;
}

const QUICK_NAV_ITEMS: QuickNavItem[] = [
  { label: 'About', targetId: 'about' },
  { label: 'Projects', targetId: 'projects' },
  { label: 'Services', targetId: 'services' },
];

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nextVisible = window.scrollY > 320;
      setVisible(nextVisible);
      if (!nextVisible) {
        setHovered(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    setHovered(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectItem = (item: QuickNavItem) => {
    setHovered(false);
    document.getElementById(item.targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      onMouseEnter={() => {
        if (visible) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => {
        if (visible) setHovered(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setHovered(false);
        }
      }}
      className={`fixed right-4 bottom-5 z-40 flex flex-col items-end gap-2.5 sm:right-7 sm:bottom-6 ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Animated Upward Pop-up Quick Menu */}
      <AnimatePresence>
        {visible && hovered && (
          <motion.nav
            aria-label="Quick section navigation"
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.7 }}
            className="flex flex-col items-end gap-1.5 pb-1"
          >
            {QUICK_NAV_ITEMS.map((item, idx) => {
              // Stagger bottom-most item first so menu blooms upward from TOP button
              const reverseOrder = QUICK_NAV_ITEMS.length - 1 - idx;
              return (
                <motion.button
                  key={item.label}
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  initial={{ opacity: 0, y: 14, scale: 0.88 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.92 }}
                  transition={{
                    type: 'spring',
                    stiffness: 460,
                    damping: 26,
                    delay: reverseOrder * 0.035,
                  }}
                  whileHover={{ x: -3 }}
                  whileTap={{ scale: 0.96 }}
                  className="cursor-pointer whitespace-nowrap rounded-full border border-[#D4FF3F]/35 bg-[#0C0C0C]/90 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#D7E2EA] shadow-[0_10px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors duration-150 hover:border-[#D4FF3F] hover:bg-[#D4FF3F] hover:text-[#0C0C0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4FF3F]"
                >
                  {item.label}
                </motion.button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Main TOP Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        aria-expanded={hovered}
        title="Back to top"
        className={`flex h-11 w-11 flex-col items-center justify-center gap-0.5 rounded-full border border-[#D4FF3F] bg-[#D4FF3F] text-[#0C0C0C] shadow-[0_8px_24px_rgba(212,255,63,0.35)] backdrop-blur-md transition-all duration-300 hover:border-[#E1FF70] hover:bg-[#E1FF70] hover:shadow-[0_10px_28px_rgba(212,255,63,0.5)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4FF3F] sm:h-12 sm:w-12 ${
          visible
            ? 'pointer-events-auto translate-y-0 cursor-pointer opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            hovered ? '-translate-y-0.5' : ''
          }`}
          strokeWidth={2.35}
          aria-hidden="true"
        />
        <span className="text-[9px] font-bold uppercase leading-none tracking-[0.14em]">
          Top
        </span>
      </button>
    </div>
  );
}
