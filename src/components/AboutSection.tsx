import { useState, type MouseEvent } from 'react';
import { Download } from 'lucide-react';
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
  },
  {
    id: 'straive',
    title: 'Data Analyst — Straive (formerly SPi Global)',
    period: '(December 2014 – September 2018)',
    coePath: `${import.meta.env.BASE_URL}assets/aistudio/COE_John_Rey_Lim_da7337a5.pdf`,
    coeDownloadName: 'John_Rey_Lim_Straive_COE.pdf',
  },
];

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownloadCoe = async (
    e: MouseEvent<HTMLAnchorElement>,
    exp: (typeof EXPERIENCES)[number],
  ) => {
    e.preventDefault();
    if (downloadingId) return;
    setDownloadingId(exp.id);

    try {
      const resolvedUrl = new URL(exp.coePath, window.location.href).toString();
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
    }
  };

  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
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
      </div>
    </section>
  );
}
