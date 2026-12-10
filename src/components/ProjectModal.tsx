import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, BookOpen, Clock, FileCheck2, X } from 'lucide-react';
import type { ProjectItem } from './ProjectsSection';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: () => void;
  onSelectMedia: (project: ProjectItem, mediaIndex: number) => void;
  disableEscape?: boolean;
}

export function ProjectModal({
  project,
  onClose,
  onRequestSimilar,
  onSelectMedia,
  disableEscape = false,
}: ProjectModalProps) {
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [proofOpen, setProofOpen] = useState(false);

  useEffect(() => {
    setActionNotice(null);
    setProofOpen(false);
  }, [project]);

  useEffect(() => {
    if (!project || disableEscape) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (proofOpen) {
          setProofOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, disableEscape, proofOpen]);

  return (
    <>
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
            className="relative flex max-h-[92vh] w-[95vw] max-w-[1340px] flex-col overflow-y-auto rounded-[28px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 text-[#D7E2EA] sm:rounded-[36px] sm:p-6 md:h-[88vh] md:overflow-hidden md:p-7"
          >
            <div className="flex shrink-0 items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/60">
                  <span className="tabular-nums">{project.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{project.category}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="hero-heading mt-1 text-2xl font-black uppercase leading-none tracking-tight sm:text-3xl md:text-4xl"
                >
                  {project.name}
                </h2>
                <p className="mt-1.5 max-w-2xl text-xs font-light leading-relaxed text-[#D7E2EA]/80 sm:text-sm">
                  {project.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {project.comingSoon ? (
              <div className="mt-4 flex min-h-[280px] flex-1 flex-col items-center justify-center gap-3 rounded-[24px] border border-[#D7E2EA]/15 bg-[#121417] px-6 py-12 text-center">
                <Clock className="h-10 w-10 text-[#D7E2EA]/45" aria-hidden="true" />
                <p className="hero-heading text-3xl font-black uppercase tracking-tight sm:text-5xl">
                  Coming Soon
                </p>
                <p className="max-w-md text-xs font-light leading-relaxed text-[#D7E2EA]/65 sm:text-sm">
                  Full visuals and live case study details for {project.name} are coming soon.
                </p>
              </div>
            ) : (
              <div className="mt-4 grid min-h-0 flex-1 grid-cols-1 gap-3.5 md:grid-cols-[1fr_1.55fr] md:grid-rows-1">
                <div className="flex min-h-0 flex-col gap-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectMedia(project, 0)}
                    aria-label={`Enlarge ${project.name} detail 1`}
                    className="group h-36 w-full cursor-pointer overflow-hidden rounded-[22px] bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] md:h-auto md:min-h-0 md:flex-1 md:rounded-[24px]"
                  >
                    <img
                      src={project.col1Top}
                      alt={`${project.name} detail 1`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectMedia(project, 1)}
                    aria-label={`Enlarge ${project.name} detail 2`}
                    className="group h-36 w-full cursor-pointer overflow-hidden rounded-[22px] bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] md:h-auto md:min-h-0 md:flex-1 md:rounded-[24px]"
                  >
                    <img
                      src={project.col1Bottom}
                      alt={`${project.name} detail 2`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                </div>
                {project.col2IsVideo ? (
                  <button
                    type="button"
                    onClick={() => onSelectMedia(project, 2)}
                    aria-label={`Enlarge ${project.name} video showcase`}
                    className="group h-44 w-full cursor-pointer overflow-hidden rounded-[22px] bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] md:h-full md:min-h-0 md:rounded-[24px]"
                  >
                    <video
                      src={project.col2Tall}
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-label={`${project.name} video showcase`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectMedia(project, 2)}
                    aria-label={`Enlarge ${project.name} showcase`}
                    className="group h-44 w-full cursor-pointer overflow-hidden rounded-[22px] bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] md:h-full md:min-h-0 md:rounded-[24px]"
                  >
                    <img
                      src={project.col2Tall}
                      alt={`${project.name} showcase`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                )}
              </div>
            )}

            {actionNotice && (
              <p className="mt-3 shrink-0 rounded-xl border border-[#D7E2EA]/20 bg-[#141619] px-4 py-2 text-xs text-[#D7E2EA]/85">
                {actionNotice}
              </p>
            )}

            <div className="mt-4 flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#D7E2EA]/15 pt-4">
              <span className="text-[11px] font-light uppercase tracking-wider text-[#D7E2EA]/60 sm:text-xs">
                {project.tags || '3D Direction · Lighting · Motion'}
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.hasBookActions && (
                  <>
                    {project.publishedBookUrl ? (
                      <a
                        href={project.publishedBookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="download-cv-btn inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-widest text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
                      >
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Actual Book Published</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setActionNotice(
                            'Actual Book Published link has not been added yet.',
                          )
                        }
                        className="download-cv-btn inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-widest text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
                      >
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Actual Book Published</span>
                      </button>
                    )}

                    {project.proofUrl ? (
                      <button
                        type="button"
                        onClick={() => setProofOpen(true)}
                        className="download-cv-btn inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-widest text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
                      >
                        <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Proof</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setActionNotice('Proof document or link has not been added yet.')
                        }
                        className="download-cv-btn inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-widest text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
                      >
                        <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Proof</span>
                      </button>
                    )}
                  </>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestSimilar();
                  }}
                  className="flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-full border-2 border-[#D7E2EA] px-5 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
                >
                  <span>Inquire About This Style</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>

    <AnimatePresence>
      {project && proofOpen && project.proofUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setProofOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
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
                  <span>Published Formatting Credit</span>
                  <span aria-hidden="true">/</span>
                  <span>{project.name}</span>
                </div>
                <h2
                  id="proof-modal-title"
                  className="hero-heading mt-1 text-xl font-black uppercase leading-snug tracking-tight sm:text-3xl"
                >
                  Proof of Publication
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setProofOpen(false)}
                aria-label="Go back and close proof preview"
                className="flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#D7E2EA]/35 px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:px-5"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>GO BACK</span>
              </button>
            </div>

            <div className="mt-4 flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#141619] p-2 sm:p-3">
              <img
                src={project.proofUrl}
                alt={`Proof of publication for ${project.name}`}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[72vh] w-full rounded-xl object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
