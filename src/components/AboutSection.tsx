import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const EXPERIENCES = [
  {
    id: 'oceanclick',
    title: 'Video Editor - Multimedia and Graphics Specialist — OceanClick Virtual Solutions',
    period: '(May 2022 – July 2023)',
    coePath: `${import.meta.env.BASE_URL}assets/aistudio/COE_.docx__1___1__f316624a.pdf`,
    coeDownloadName: 'John_Rey_Lim_OceanClick_COE.pdf',
    previewPath: `${import.meta.env.BASE_URL}assets/certificates/coe-oceanclick.png`,
  },
  {
    id: 'straive',
    title: 'Data Analyst — Straive (formerly SPi Global)',
    period: '(December 2014 – September 2018)',
    coePath: `${import.meta.env.BASE_URL}assets/aistudio/COE_John_Rey_Lim_da7337a5.pdf`,
    coeDownloadName: 'John_Rey_Lim_Straive_COE.pdf',
    previewPath: `${import.meta.env.BASE_URL}assets/certificates/coe-straive.png`,
  },
];

const SOCIAL_PLATFORMS = [
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61585391031567',
    iconPath: `${import.meta.env.BASE_URL}assets/aistudio/Facebook_fc8c2077.png`,
    wide: false,
    darkWordmark: false,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://www.instagram.com/itsjohnreylim?jplx=N255Z3N2YTY4bHQ3&utm_source=qr',
    iconPath: `${import.meta.env.BASE_URL}assets/aistudio/Instagram__2__bb2b4b24.png`,
    wide: false,
    darkWordmark: false,
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    href: 'https://www.tiktok.com/@itsjohnreylim?_r=1&_t=ZS-9BwJ5KIxV4A',
    iconPath: `${import.meta.env.BASE_URL}assets/aistudio/tiktok__2__62bc1e88.png`,
    wide: false,
    darkWordmark: false,
  },
  {
    id: 'upwork',
    name: 'Upwork',
    href: 'https://www.upwork.com/freelancers/~012d7d6ec8ce8f374b?mp_source=share',
    iconPath: `${import.meta.env.BASE_URL}assets/aistudio/Upwork__2__0478f41d.png`,
    wide: true,
    darkWordmark: true,
  },
  {
    id: 'onlinejobs',
    name: 'OnlineJobs.ph',
    href: 'https://www.onlinejobs.ph/jobseekers/info/5536338',
    iconPath: `${import.meta.env.BASE_URL}assets/aistudio/OnlineJobs_ab891dbc.png`,
    wide: true,
    darkWordmark: false,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/johnreylim',
    iconPath: `${import.meta.env.BASE_URL}assets/aistudio/LinkedIn_dfd83b48.png`,
    wide: false,
    darkWordmark: false,
  },
];

type ExperienceItem = (typeof EXPERIENCES)[number];

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [activeCoe, setActiveCoe] = useState<ExperienceItem | null>(null);

  const closeCoePreview = () => setActiveCoe(null);

  useEffect(() => {
    if (!activeCoe) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCoe(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCoe]);

  const triggerPdfDownload = async (exp: ExperienceItem) => {
    if (downloadingId) return;
    setDownloadingId(exp.id);

    const resolvedUrl = new URL(exp.coePath, window.location.href).toString();

    try {
      const response = await fetch(resolvedUrl, { credentials: 'include' });
      if (!response.ok) throw new Error('Failed to fetch COE');

      const buffer = await response.arrayBuffer();
      const header = new TextDecoder().decode(buffer.slice(0, 5));
      if (!header.startsWith('%PDF-')) {
        throw new Error('Invalid PDF response');
      }

      const blob = new Blob([buffer], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = exp.coeDownloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
    } catch {
      const link = document.createElement('a');
      link.href = exp.coePath;
      link.download = exp.coeDownloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloadingId(null);
      setActiveCoe(exp);
    }
  };

  const handleDownloadCoe = (
    e: MouseEvent<HTMLAnchorElement>,
    exp: ExperienceItem,
  ) => {
    e.preventDefault();
    void triggerPdfDownload(exp);
  };

  return (
    <>
      <section
        id="about"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-transparent px-5 py-20 sm:px-8 md:px-10"
      >
        {/* Center content */}
        <div className="relative z-10 flex w-full max-w-6xl flex-col items-center gap-14 sm:gap-16 md:gap-20">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(1.85rem, 6.5vw, 88px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <div className="grid w-full grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <AnimatedText
              text="I'm a Multimedia and Graphic Designer, Video Editor, and Data Analyst VA, with over 10 years of combined experience in creative design, digital content production, data analysis, and administrative support. Let's build something incredible together!"
              className="text-center font-medium uppercase leading-relaxed text-[#D7E2EA] md:text-left"
              style={{ fontSize: 'clamp(1rem, 1.8vw, 1.35rem)' }}
            />

            <FadeIn delay={0.15} y={24} className="w-full">
              <div className="flex flex-col text-center md:text-left">
                {EXPERIENCES.map((exp, idx) => {
                  const isDownloading = downloadingId === exp.id;
                  return (
                    <div
                      key={exp.id}
                      className={
                        idx < EXPERIENCES.length - 1
                          ? 'border-b border-[#D7E2EA]/15 pb-6'
                          : 'pt-6'
                      }
                    >
                      <h3
                        className="font-medium uppercase leading-snug text-[#D7E2EA]"
                        style={{ fontSize: 'clamp(0.95rem, 1.55vw, 1.2rem)' }}
                      >
                        {exp.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-light uppercase tracking-wider text-[#D7E2EA]/65 tabular-nums sm:text-base">
                        {exp.period}
                      </p>
                      <div className="mt-3.5 flex justify-center md:justify-start">
                        <a
                          href={exp.coePath}
                          download={exp.coeDownloadName}
                          onClick={(e) => handleDownloadCoe(e, exp)}
                          aria-busy={isDownloading}
                          className="download-cv-btn inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-[10px] font-medium uppercase tracking-wider text-white select-none active:scale-95 focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C] sm:px-5 sm:py-2 sm:text-xs"
                        >
                          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>
                            {isDownloading
                              ? 'Downloading COE...'
                              : 'Download Certificate of Employment (COE)'}
                          </span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>

          <ContactButton onClick={onOpenContact} />

          <FadeIn delay={0.2} y={20} className="w-full max-w-5xl">
            <div
              aria-label="Social and Freelance Platforms"
              className="grid grid-cols-3 items-center justify-items-center gap-x-5 gap-y-6 pt-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-6 md:flex-nowrap md:gap-8"
            >
              {SOCIAL_PLATFORMS.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={platform.name}
                  aria-label={`Visit ${platform.name} profile (opens in a new tab)`}
                  className="group relative flex cursor-pointer items-center justify-center rounded-xl p-1 transition-transform duration-200 hover:-translate-y-1 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
                >
                  <img
                    src={platform.iconPath}
                    alt={platform.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={
                      platform.wide
                        ? `h-8 w-auto object-contain sm:h-10 md:h-11 lg:h-12 ${
                            platform.darkWordmark
                              ? 'drop-shadow-[0_0_2px_rgba(255,255,255,0.85)] drop-shadow-[0_4px_14px_rgba(215,226,234,0.28)]'
                              : 'drop-shadow-[0_0_1px_rgba(255,255,255,0.5)] drop-shadow-[0_4px_14px_rgba(215,226,234,0.2)]'
                          }`
                        : 'h-11 w-11 object-contain drop-shadow-[0_4px_14px_rgba(215,226,234,0.2)] sm:h-13 sm:w-13 md:h-14 md:w-14'
                    }
                  />
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <AnimatePresence>
        {activeCoe && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={closeCoePreview}
            role="dialog"
            aria-modal="true"
            aria-labelledby="coe-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 text-[#D7E2EA] sm:rounded-[36px] sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D7E2EA]/15 pb-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/65">
                    <span>Certificate of Employment</span>
                    <span aria-hidden="true">/</span>
                    <span>{activeCoe.period}</span>
                  </div>
                  <h2
                    id="coe-modal-title"
                    className="hero-heading mt-1 text-lg font-bold uppercase leading-snug tracking-tight sm:text-2xl"
                  >
                    {activeCoe.title}
                  </h2>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <a
                    href={activeCoe.coePath}
                    download={activeCoe.coeDownloadName}
                    onClick={(e) => handleDownloadCoe(e, activeCoe)}
                    className="flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-[#D7E2EA]/35 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={closeCoePreview}
                    aria-label="Go back and close COE preview"
                    className="flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-[#D7E2EA]/35 px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:px-5"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>GO BACK</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 flex-1 overflow-y-auto rounded-2xl bg-white p-2 sm:p-4">
                <img
                  src={activeCoe.previewPath}
                  alt={`Certificate of Employment — ${activeCoe.title}`}
                  referrerPolicy="no-referrer"
                  className="mx-auto w-full max-w-2xl rounded-lg object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
