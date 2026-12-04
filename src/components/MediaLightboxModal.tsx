import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectItem } from './ProjectsSection';

export interface ProjectMediaPreview {
  project: ProjectItem;
  index: number;
}

interface MediaLightboxModalProps {
  preview: ProjectMediaPreview | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function MediaLightboxModal({
  preview,
  onClose,
  onChangeIndex,
}: MediaLightboxModalProps) {
  useEffect(() => {
    if (!preview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((preview.index + 2) % 3);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((preview.index + 1) % 3);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preview, onClose, onChangeIndex]);

  const items = preview
    ? [
        {
          src: preview.project.col1Top,
          isVideo: false,
          label: `${preview.project.name} — View 1 of 3`,
        },
        {
          src: preview.project.col1Bottom,
          isVideo: false,
          label: `${preview.project.name} — View 2 of 3`,
        },
        {
          src: preview.project.col2Tall,
          isVideo: Boolean(preview.project.col2IsVideo),
          label: `${preview.project.name} — View 3 of 3`,
        },
      ]
    : [];

  const activeItem = preview ? items[preview.index] : null;

  return (
    <AnimatePresence>
      {preview && activeItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="media-lightbox-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 text-[#D7E2EA] sm:rounded-[36px] sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D7E2EA]/15 pb-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/65">
                  <span className="tabular-nums">{preview.project.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{preview.project.category}</span>
                  <span aria-hidden="true">/</span>
                  <span className="tabular-nums">{preview.index + 1} of 3</span>
                </div>
                <h2
                  id="media-lightbox-title"
                  className="hero-heading mt-1 text-xl font-black uppercase leading-snug tracking-tight sm:text-3xl"
                >
                  {preview.project.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Go back and close enlarged preview"
                className="flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#D7E2EA]/35 px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:px-5"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>GO BACK</span>
              </button>
            </div>

            <div className="relative mt-4 flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#141619] p-2 sm:p-3">
              {activeItem.isVideo ? (
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  autoPlay
                  loop
                  muted
                  controls
                  playsInline
                  aria-label={activeItem.label}
                  className="mx-auto max-h-[70vh] w-full rounded-xl bg-black object-contain"
                />
              ) : (
                <img
                  key={activeItem.src}
                  src={activeItem.src}
                  alt={activeItem.label}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[70vh] w-full rounded-xl object-contain"
                />
              )}

              <button
                type="button"
                onClick={() => onChangeIndex((preview.index + 2) % 3)}
                aria-label="Previous showcase item"
                className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/35 bg-[#0C0C0C]/80 text-[#D7E2EA] backdrop-blur-sm transition-colors hover:bg-[#D7E2EA]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:left-5 sm:h-11 sm:w-11"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => onChangeIndex((preview.index + 1) % 3)}
                aria-label="Next showcase item"
                className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/35 bg-[#0C0C0C]/80 text-[#D7E2EA] backdrop-blur-sm transition-colors hover:bg-[#D7E2EA]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:right-5 sm:h-11 sm:w-11"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
