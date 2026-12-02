import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from './ProjectsSection';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: () => void;
}

export function ProjectModal({ project, onClose, onRequestSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[32px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 text-[#D7E2EA] sm:rounded-[44px] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
                  <span className="tabular-nums">{project.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{project.category}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="hero-heading mt-1 text-3xl font-black uppercase leading-none tracking-tight sm:text-5xl"
                >
                  {project.name}
                </h2>
                <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-[#D7E2EA]/80 sm:text-base">
                  {project.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-[2fr_3fr]">
              <div className="flex flex-col gap-4">
                <img
                  src={project.col1Top}
                  alt={`${project.name} detail 1`}
                  referrerPolicy="no-referrer"
                  className="h-56 w-full rounded-[28px] bg-[#161616] object-cover"
                />
                <img
                  src={project.col1Bottom}
                  alt={`${project.name} detail 2`}
                  referrerPolicy="no-referrer"
                  className="h-64 w-full rounded-[28px] bg-[#161616] object-cover"
                />
              </div>
              <img
                src={project.col2Tall}
                alt={`${project.name} showcase`}
                referrerPolicy="no-referrer"
                className="h-full min-h-[300px] w-full rounded-[28px] bg-[#161616] object-cover"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D7E2EA]/15 pt-5">
              <span className="text-xs font-light uppercase tracking-wider text-[#D7E2EA]/60">
                3D Direction · Lighting · Motion
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestSimilar();
                }}
                className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:text-sm"
              >
                <span>Inquire About This Style</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
