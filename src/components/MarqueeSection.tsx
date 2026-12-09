import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, X } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';

interface CertificateItem {
  id: string;
  file: string;
  title: string;
  issuer: string;
  date: string;
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: 'access-awareness',
    file: 'cert-01-access-awareness.webp',
    title: 'Access, Awareness, Innovation, and Security',
    issuer: 'DICT–CAR',
    date: 'January 21, 2026',
  },
  {
    id: 'dict-work-smarter-ai',
    file: 'cert-02-dict-work-smarter-ai.webp',
    title: 'Work Smarter, Not Harder: Optimize Work with AI',
    issuer: 'DICT CAR · ILCDB',
    date: 'January 28, 2026',
  },
  {
    id: 'dict-blockchain',
    file: 'cert-03-dict-blockchain.webp',
    title: 'Blockchain Fundamentals - How it Works',
    issuer: 'DICT Region IX & BASULTA',
    date: 'February 14, 2026',
  },
  {
    id: 'dict-notebooklm',
    file: 'cert-04-dict-notebooklm.webp',
    title: 'Artificial Intelligence for Education: Unlocking NotebookLM',
    issuer: 'DICT Region IX & BASULTA',
    date: 'January 30, 2026',
  },
  {
    id: 'dict-ai-storybooks',
    file: 'cert-05-dict-ai-storybooks.webp',
    title: 'Utilizing AI to Develop Interactive and Personalized Storybooks',
    issuer: 'DICT Region IX & BASULTA',
    date: 'January 30, 2026',
  },
  {
    id: 'dict-creative-digitalization',
    file: 'cert-06-dict-creative-digitalization.webp',
    title: 'Creative Digitalization in Advertising / Marketing',
    issuer: 'DICT Region IX & BASULTA',
    date: 'February 14, 2026',
  },
  {
    id: 'asean-ai-learning',
    file: 'cert-07-asean-ai-learning.webp',
    title: 'AI Learning Modules (12 Hours)',
    issuer: 'ASEAN Foundation · Google.org',
    date: 'December 25, 2025',
  },
  {
    id: 'teded-idea-workshop',
    file: 'cert-08-teded-idea-workshop.webp',
    title: 'TED-Ed Educator Talks: Idea Workshop',
    issuer: 'TED-Ed',
    date: 'Certificate of Completion',
  },
  {
    id: 'cisco-create-digital-content',
    file: 'cert-09-cisco-create-digital-content.webp',
    title: 'Create Digital Content, Communicate, and Collaborate Online',
    issuer: 'Cisco Networking Academy · OpenEDG',
    date: 'January 13, 2026',
  },
  {
    id: 'cisco-data-analytics',
    file: 'cert-10-cisco-data-analytics.webp',
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'January 18, 2026',
  },
  {
    id: 'cisco-data-science-python',
    file: 'cert-11-cisco-data-science-python.webp',
    title: 'Data Science Essentials with Python',
    issuer: 'Cisco Networking Academy',
    date: 'January 20, 2026',
  },
  {
    id: 'pco-foi-writeshop',
    file: 'cert-12-pco-foi-writeshop.webp',
    title: 'Freedom of Information (FOI) Ordinance Writeshop for LGUs',
    issuer: 'Presidential Communications Office',
    date: 'February 19, 2026',
  },
  {
    id: 'dict-mobile-technology',
    file: 'cert-13-dict-mobile-technology.webp',
    title: 'Fundamentals of Mobile Technology',
    issuer: 'DICT Region 2 · ILCDB',
    date: 'January 29, 2026',
  },
  {
    id: 'tesda-visual-graphic-design',
    file: 'cert-14-tesda-visual-graphic-design.webp',
    title: 'Introduction to Visual Graphic Design',
    issuer: 'TESDA Online Program',
    date: 'February 13, 2026',
  },
];

const ROW_1 = CERTIFICATES.slice(0, 7);
const ROW_2 = CERTIFICATES.slice(7);

const ROW_1_TRIPLED = [...ROW_1, ...ROW_1, ...ROW_1];
const ROW_2_TRIPLED = [...ROW_2, ...ROW_2, ...ROW_2];

const getCertSrc = (file: string) =>
  `${import.meta.env.BASE_URL}assets/certificates/${file}?v=2`;

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const [showAllCerts, setShowAllCerts] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const updateOffset = () => {
      if (!sectionRef.current || prefersReducedMotion) {
        setOffset(0);
        return;
      }
      const sectionTop = sectionRef.current.offsetTop;
      const calculated = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(calculated);
    };

    updateOffset();
    window.addEventListener('scroll', updateOffset, { passive: true });
    window.addEventListener('resize', updateOffset, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateOffset);
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  useEffect(() => {
    if (!activeCert && !showAllCerts) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeCert) setActiveCert(null);
        else setShowAllCerts(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert, showAllCerts]);

  return (
    <>
      <section
        id="certificates"
        ref={sectionRef}
        className="flex flex-col gap-3 overflow-hidden bg-transparent pt-16 pb-10 sm:pt-20 sm:pb-12 md:pt-24 md:pb-14"
        aria-label="Certificates Showcase"
      >
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading mb-10 px-5 text-center font-black uppercase leading-none tracking-tight sm:mb-14 md:mb-16"
            style={{ fontSize: 'clamp(1.85rem, 6.5vw, 88px)' }}
          >
            Certificates
          </h2>
        </FadeIn>

        {/* Row 1: moves RIGHT on scroll */}
        <div className="flex justify-center overflow-hidden">
          <div
            className="flex w-max gap-3"
            style={{
              transform: `translateX(${offset - 200}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_1_TRIPLED.map((cert, index) => (
              <button
                key={`r1-${cert.id}-${index}`}
                type="button"
                onClick={() => setActiveCert(cert)}
                aria-label={`View certificate: ${cert.title}`}
                className="group h-[210px] w-[290px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[#D7E2EA]/12 bg-[#16181C] p-1.5 transition-transform duration-200 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:h-[270px] sm:w-[375px]"
              >
                <img
                  src={getCertSrc(cert.file)}
                  alt={`${cert.title} — ${cert.issuer}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-xl object-contain brightness-[0.76] contrast-[0.98] transition-[filter] duration-200 group-hover:brightness-[0.92]"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div className="flex justify-center overflow-hidden">
          <div
            className="flex w-max gap-3"
            style={{
              transform: `translateX(${-(offset - 200)}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_2_TRIPLED.map((cert, index) => (
              <button
                key={`r2-${cert.id}-${index}`}
                type="button"
                onClick={() => setActiveCert(cert)}
                aria-label={`View certificate: ${cert.title}`}
                className="group h-[210px] w-[290px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[#D7E2EA]/12 bg-[#16181C] p-1.5 transition-transform duration-200 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:h-[270px] sm:w-[375px]"
              >
                <img
                  src={getCertSrc(cert.file)}
                  alt={`${cert.title} — ${cert.issuer}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-xl object-contain brightness-[0.76] contrast-[0.98] transition-[filter] duration-200 group-hover:brightness-[0.92]"
                />
              </button>
            ))}
          </div>
        </div>
        {/* Show All Certificates CTA */}
        <div className="mt-8 flex justify-center px-5 sm:mt-10">
          <Magnet padding={50} strength={3.5}>
            <button
              type="button"
              onClick={() => setShowAllCerts(true)}
              className="download-cv-btn cursor-pointer rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white whitespace-nowrap shrink-0 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C] sm:px-10 sm:py-3.5 sm:text-sm"
            >
              SHOW ALL CERT&apos;S
            </button>
          </Magnet>
        </div>
      </section>

      <AnimatePresence>
        {showAllCerts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setShowAllCerts(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="all-certificates-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-[28px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 text-[#D7E2EA] sm:rounded-[36px] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#D7E2EA]/15 pb-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/65">
                    <span>Verified Credentials</span>
                    <span aria-hidden="true">/</span>
                    <span className="tabular-nums">{CERTIFICATES.length} Certificates</span>
                  </div>
                  <h2
                    id="all-certificates-modal-title"
                    className="hero-heading mt-1 text-2xl font-black uppercase leading-none tracking-tight sm:text-4xl"
                  >
                    All Certificates
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllCerts(false)}
                  aria-label="Go back and close all certificates gallery"
                  className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#D7E2EA]/35 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap transition-colors duration-200 hover:bg-[#D7E2EA]/10 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:px-6 sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>GO BACK</span>
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {CERTIFICATES.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`View certificate: ${cert.title}`}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#D7E2EA]/15 bg-[#141619] p-3 text-left transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D7E2EA]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
                  >
                    <div className="aspect-[1.41/1] w-full overflow-hidden rounded-[10px] bg-[#1C1F24] p-1">
                      <img
                        src={getCertSrc(cert.file)}
                        alt={`${cert.title} — ${cert.issuer}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full rounded-[6px] object-contain brightness-[0.8] contrast-[0.98] transition-[filter,transform] duration-200 group-hover:scale-[1.02] group-hover:brightness-[0.95]"
                      />
                    </div>
                    <div className="mt-3 flex flex-col gap-1 px-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#D7E2EA]/60">
                        <span>{cert.issuer}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cert.date}</span>
                      </div>
                      <h3 className="text-sm font-medium leading-snug text-[#D7E2EA]">
                        {cert.title}
                      </h3>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setActiveCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 text-[#D7E2EA] sm:rounded-[36px] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/65">
                    <span>{activeCert.issuer}</span>
                    <span aria-hidden="true">/</span>
                    <span>{activeCert.date}</span>
                  </div>
                  <h2
                    id="certificate-modal-title"
                    className="hero-heading mt-1 text-xl font-bold leading-snug tracking-tight sm:text-2xl"
                  >
                    {activeCert.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl bg-white p-2">
                <img
                  src={getCertSrc(activeCert.file)}
                  alt={`${activeCert.title} — ${activeCert.issuer}`}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[70vh] w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
