import { useState, type MouseEvent } from 'react';
import { ContactButton } from './ContactButton';
import { DotMatrixHeroHeading } from './DotMatrixHeroHeading';
import { FadeIn } from './FadeIn';
import { LanyardIdCard } from './LanyardIdCard';
import { Magnet } from './Magnet';

interface HeroSectionProps {
  onOpenContact: () => void;
  onOpenMySelf: () => void;
  introDone?: boolean;
}

const CV_ASSET_PATH = `${import.meta.env.BASE_URL}assets/aistudio/Updated_CV__2027__f2160f7f.pdf`;
const CV_DOWNLOAD_NAME = 'John_Rey_Lim_CV_2027.pdf';

export function HeroSection({
  onOpenContact,
  onOpenMySelf,
  introDone = true,
}: HeroSectionProps) {
  const [downloadingCv, setDownloadingCv] = useState(false);

  const handleDownloadCv = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (downloadingCv) return;
    setDownloadingCv(true);

    try {
      const resolvedUrl = new URL(CV_ASSET_PATH, window.location.href).toString();
      const response = await fetch(resolvedUrl, { credentials: 'include' });
      if (!response.ok) throw new Error('Failed to fetch CV');

      const buffer = await response.arrayBuffer();
      const header = new TextDecoder().decode(buffer.slice(0, 5));
      if (!header.startsWith('%PDF-')) {
        throw new Error('Invalid PDF response');
      }

      const blob = new Blob([buffer], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = CV_DOWNLOAD_NAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
    } catch {
      const link = document.createElement('a');
      link.href = CV_ASSET_PATH;
      link.download = CV_DOWNLOAD_NAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloadingCv(false);
    }
  };
  return (
    <section
      className="relative flex h-screen flex-col justify-between bg-transparent"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Navbar + Massive Heading */}
      <div>
        <FadeIn delay={0} y={-20} as="header" className="relative z-40">
          <nav
            aria-label="Primary Navigation"
            className="flex w-full items-center justify-between px-4 pt-6 sm:px-6 md:px-10 md:pt-8"
          >
            <a
              href="#about"
              className="whitespace-nowrap shrink-0 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-sm md:text-lg lg:text-[1.4rem]"
            >
              About
            </a>
            <a
              href="#services"
              className="whitespace-nowrap shrink-0 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-sm md:text-lg lg:text-[1.4rem]"
            >
              Services
            </a>
            <a
              href="#projects"
              className="whitespace-nowrap shrink-0 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-sm md:text-lg lg:text-[1.4rem]"
            >
              Projects
            </a>
            <button
              type="button"
              onClick={onOpenMySelf}
              className="cursor-pointer whitespace-nowrap shrink-0 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-sm md:text-lg lg:text-[1.4rem]"
            >
              My Self
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="cursor-pointer whitespace-nowrap shrink-0 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-sm md:text-lg lg:text-[1.4rem]"
            >
              Contact
            </button>
          </nav>
        </FadeIn>

        <div className="relative z-20 px-4 sm:px-6 md:px-10">
          <DotMatrixHeroHeading text="HI, I'M JOHN" ready={introDone} />
        </div>
      </div>

      {/* The Living Portrait */}
      <div className="hero-portrait-wrap" id="magnetWrap">
        <FadeIn delay={0.6} y={30}>
          <div className="hero-portrait-inner" id="magnetInner">
            <img
              id="faceFallback"
              src={`${import.meta.env.BASE_URL}assets/aistudio/rest_52ca3983.png`}
              alt="Portrait"
            />
            <canvas id="faceGl" aria-hidden="true"></canvas>
            <div id="faceProps" aria-hidden="true">
              <svg id="faceFly" viewBox="0 0 32 32">
                <path
                  className="wing"
                  d="M15 15C12 9.500 4.500 8.500 2 13c2.500 4.500 10 4.500 13 2z"
                />
                <path
                  className="wing r"
                  d="M17 15c3-5.500 10.500-6.500 13-2-2.500 4.500-10 4.500-13 2z"
                />
                <ellipse cx="16" cy="19.500" rx="4" ry="6.500" />
                <circle cx="16" cy="11.500" r="3.300" />
              </svg>
              <svg id="faceHand" viewBox="0 0 32 32">
                <path
                  className="open"
                  d="M10.500 16.500V8.200a1.800 1.800 0 0 1 3.600 0V14v-8a1.800 1.800 0 0 1 3.600 0V14 7a1.800 1.800 0 0 1 3.600 0v8-5a1.800 1.800 0 0 1 3.600 0v10.500c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-3.500-5.600c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.600 1z"
                />
                <path
                  className="grab"
                  d="M10.500 17v-3.300a1.800 1.800 0 0 1 3.600 0V14v-1.800a1.800 1.800 0 0 1 3.600 0V14v-1.300a1.800 1.800 0 0 1 3.600 0V14v-.3a1.800 1.800 0 0 1 3.600 0v6.800c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-2.300-3.700c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.700 1z"
                />
              </svg>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="pointer-events-none relative z-20 flex w-full items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <div className="flex flex-col items-start gap-8 sm:gap-12 md:gap-16 lg:gap-[8vh]">
          <FadeIn delay={0.45} y={20} className="pointer-events-auto">
            <Magnet padding={60} strength={3}>
              <a
                href={CV_ASSET_PATH}
                download={CV_DOWNLOAD_NAME}
                onClick={handleDownloadCv}
                aria-label="Download CV"
                aria-busy={downloadingCv}
                className="download-cv-btn inline-flex items-center justify-center cursor-pointer rounded-full px-7 py-3 sm:px-9 sm:py-3.5 md:px-11 md:py-4 text-white font-medium uppercase tracking-widest text-xs sm:text-sm md:text-base whitespace-nowrap shrink-0 select-none active:scale-95 focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
              >
                {downloadingCv ? 'Downloading...' : 'Download CV'}
              </a>
            </Magnet>
          </FadeIn>

          <FadeIn delay={0.35} y={20} className="pointer-events-auto">
            <p className="max-w-[180px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] text-[clamp(0.75rem,1.4vw,1.15rem)] sm:max-w-[260px] md:max-w-[340px] lg:max-w-[460px] lg:text-[1.75rem] lg:leading-[1.2] xl:max-w-[540px] xl:text-[2.1rem]">
              I am a Data Analyst VA, Multimedia Graphic Specialist, and Book Layout Design
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.5} y={20} className="pointer-events-auto">
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
      {/* Hanging ID Badge with Lanyard Sling */}
      <LanyardIdCard ready={introDone} />
    </section>
  );
}
