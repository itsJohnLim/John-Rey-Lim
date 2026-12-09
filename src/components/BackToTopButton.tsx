import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className={`fixed right-4 bottom-5 z-40 flex flex-col items-center justify-center gap-0.5 rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/80 px-2.5 py-2.5 text-[#D7E2EA]/90 backdrop-blur-md transition-all duration-300 hover:border-[#D7E2EA]/60 hover:bg-[#161616] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:right-7 sm:bottom-6 sm:px-3 sm:py-3 ${
        visible
          ? 'pointer-events-auto translate-y-0 cursor-pointer opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span className="text-[9px] font-semibold uppercase tracking-[0.14em] leading-none">
        Top
      </span>
    </button>
  );
}
