import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Clock, Workflow } from 'lucide-react';
import { FadeIn } from './FadeIn';

interface ServiceItem {
  number: string;
  name: string;
  description: string;
  processImage?: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Book Interior and Layout Design',
    description:
      'Clean, readable print and digital book formatting with balanced typography, margins, and chapter layouts ready for publishing.',
    processImage: `${import.meta.env.BASE_URL}assets/aistudio/Book_Interior_Design_Workflow_0fd04b7b.png`,
  },
  {
    number: '02',
    name: 'Video Editing',
    description:
      'Short- and long-form video editing for YouTube, Instagram, TikTok, and LinkedIn with pacing, captions, and storytelling built for engagement.',
  },
  {
    number: '03',
    name: 'Thumbnail Design',
    description:
      'High-contrast, click-worthy YouTube and social thumbnails crafted with strong visual hierarchy and clear focal points.',
  },
  {
    number: '04',
    name: 'Data Analyst VA',
    description:
      'Accurate data entry, spreadsheet organization, file analysis, and virtual assistance to keep workflows and reporting running smoothly.',
  },
  {
    number: '05',
    name: 'SEO and Digital Marketing',
    description:
      'YouTube SEO optimization, keyword research, metadata structuring, and digital content strategies that help channels and brands grow.',
  },
];

export function ServicesSection() {
  const [activeProcess, setActiveProcess] = useState<{
    number: string;
    name: string;
    image?: string;
  } | null>(null);

  useEffect(() => {
    if (!activeProcess) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProcess(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProcess]);

  return (
    <section
      id="services"
      className="bg-[linear-gradient(180deg,#0C0C0C_0%,#0C0C0C_calc(100%-80px),transparent_100%)] px-5 pt-8 pb-16 sm:px-8 sm:pt-10 sm:pb-18 md:px-10 md:pt-12 md:pb-20"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-10 text-center font-black uppercase leading-none tracking-tight sm:mb-12 md:mb-16"
          style={{ fontSize: 'clamp(1.85rem, 6.5vw, 88px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:gap-10 sm:py-10 md:gap-14 md:py-12"
              style={{
                borderBottom:
                  i < SERVICES.length - 1 ? '1px solid rgba(215, 226, 234, 0.15)' : 'none',
              }}
            >
              <span
                className="shrink-0 font-black leading-none text-[#D7E2EA] tabular-nums"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>

              <div className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase leading-tight text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#D7E2EA]/70"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveProcess({
                    number: service.number,
                    name: service.name,
                    image: service.processImage,
                  })
                }
                aria-label={
                  service.processImage
                    ? `View workflow process for ${service.name}`
                    : `${service.name} workflow coming soon`
                }
                className="download-cv-btn inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:ml-auto sm:self-center sm:px-6 sm:py-3"
              >
                {service.processImage ? (
                  <>
                    <Workflow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>MY PROCESS</span>
                  </>
                ) : (
                  <>
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>COMING SOON</span>
                  </>
                )}
              </button>
            </div>
          </FadeIn>
        ))}
      </div>

      <AnimatePresence>
        {activeProcess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setActiveProcess(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-process-modal-title"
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
                    <span className="tabular-nums">{activeProcess.number}</span>
                    <span aria-hidden="true">/</span>
                    <span>Workflow</span>
                  </div>
                  <h2
                    id="service-process-modal-title"
                    className="hero-heading mt-1 text-xl font-black uppercase leading-snug tracking-tight sm:text-3xl"
                  >
                    {activeProcess.name} Process
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProcess(null)}
                  aria-label="Go back and close process preview"
                  className="flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#D7E2EA]/35 px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:px-5"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>GO BACK</span>
                </button>
              </div>

              <div className="mt-4 flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#141619] p-2 sm:p-3">
                {activeProcess.image ? (
                  <img
                    src={activeProcess.image}
                    alt={`${activeProcess.name} workflow diagram`}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[75vh] w-full rounded-xl object-contain"
                  />
                ) : (
                  <div className="flex min-h-[240px] w-full flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                    <Clock className="h-9 w-9 text-[#D7E2EA]/45" aria-hidden="true" />
                    <p className="hero-heading text-2xl font-black uppercase tracking-tight sm:text-3xl">
                      Coming Soon
                    </p>
                    <p className="max-w-md text-xs font-light leading-relaxed text-[#D7E2EA]/60 sm:text-sm">
                      The workflow visual for {activeProcess.name} is coming soon.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
