import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  col1Top: string;
  col1Bottom: string;
  col2Tall: string;
  col2IsVideo?: boolean;
  comingSoon?: boolean;
  tags?: string;
  hasBookActions?: boolean;
  publishedBookUrl?: string;
  proofUrl?: string;
  summary: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Memoir (Autobiography) book',
    category: 'Client',
    col1Top: `${import.meta.env.BASE_URL}assets/aistudio/Hardcover_book_mockup_displaying__4e28dc9b_2K_03876194.jpg`,
    col1Bottom: `${import.meta.env.BASE_URL}assets/aistudio/Mockup_of_open_book_da5c2ed5_2K_49cf08c0.jpg`,
    col2Tall: `${import.meta.env.BASE_URL}assets/aistudio/Book_pages_flipping_fast.mp4`,
    col2IsVideo: true,
    tags: 'Book Interior · Layout Design',
    hasBookActions: true,
    publishedBookUrl:
      'https://www.amazon.com/Embracing-Me-April-Hernandez-Castillo/dp/1732550751',
    proofUrl: `${import.meta.env.BASE_URL}assets/aistudio/image.png_8dbd776c_2K_d99fdb1f.jpg`,
    summary:
      'Complete interior layout, typography hierarchy, chapter formatting, and print-ready book design for a Memoir (Autobiography) book.',
  },
  {
    number: '02',
    name: 'Inspirational / Motivational',
    category: 'Client',
    col1Top: `${import.meta.env.BASE_URL}assets/aistudio/Creating_hardcover_book_mockup_143f98b2_1c972f42.jpg`,
    col1Bottom: `${import.meta.env.BASE_URL}assets/aistudio/Open_book_mockup_fcd1ac96_3e89fcbd.jpg`,
    col2Tall: `${import.meta.env.BASE_URL}assets/aistudio/Book_flipping_inspirational_fast.mp4`,
    col2IsVideo: true,
    tags: 'Book Interior · Layout Design',
    summary:
      'Complete book interior layout, clean typography hierarchy, chapter formatting, and print-ready design for Homeless by Choice by Roy Juarez Jr.',
  },
  {
    number: '03',
    name: 'Solaris Digital',
    category: 'Client',
    col1Top: '',
    col1Bottom: '',
    col2Tall: '',
    comingSoon: true,
    summary:
      'Editorial layout system and bespoke visual deliverables currently in preparation.',
  },
];

export const VIDEO_EDITING_PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'YouTube Documentary Cut',
    category: 'Client',
    tags: 'Storytelling · Pacing · Color Grading',
    col1Top: '',
    col1Bottom: '',
    col2Tall: '',
    comingSoon: true,
    summary:
      'Long-form YouTube narrative editing with retention pacing, B-roll layering, sound design, and cinematic color grading.',
  },
  {
    number: '02',
    name: 'Short-Form Reels & TikTok',
    category: 'Client',
    tags: 'Hooks · Dynamic Captions · Motion',
    col1Top: '',
    col1Bottom: '',
    col2Tall: '',
    comingSoon: true,
    summary:
      'High-retention vertical edits built for Instagram Reels, TikTok, and YouTube Shorts with animated captions and punchy transitions.',
  },
  {
    number: '03',
    name: 'Brand Commercial Spotlight',
    category: 'Client',
    tags: 'Sound Design · Rhythm · Color',
    col1Top: '',
    col1Bottom: '',
    col2Tall: '',
    comingSoon: true,
    summary:
      'Beat-synced promotional edit featuring crisp motion graphics, clean audio mixing, and cohesive brand storytelling.',
  },
];

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
  onSelectMedia: (project: ProjectItem, mediaIndex: number) => void;
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
  onSelectMedia,
}: StickyProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const start = index / totalCards;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div className="sticky top-14 min-h-[76vh] pb-8 md:top-20 md:h-[76vh] md:pb-0">
      <motion.article
        style={{
          scale,
          top: `${index * 20}px`,
        }}
        className="relative mx-auto w-full max-w-6xl origin-top rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C]/88 p-4 backdrop-blur-md sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-7"
      >
        {/* Top Row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="shrink-0 font-black leading-none text-[#D7E2EA] tabular-nums"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
                {project.category}
              </span>
              <h3
                className="font-medium uppercase leading-tight tracking-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2.25rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <div className="self-start sm:self-center">
            <LiveProjectButton onClick={() => onSelectProject(project)} />
          </div>
        </div>

        {/* Bottom Row: Coming Soon placeholder or 40% / 60% Image Grid */}
        {project.comingSoon ? (
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            aria-label={`Open live project preview for ${project.name}`}
            className="mt-4 flex min-h-[260px] w-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-[32px] border border-[#D7E2EA]/15 bg-[#121417] px-6 py-10 text-center transition-colors duration-200 hover:border-[#D7E2EA]/40 hover:bg-[#16191D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:mt-6 sm:min-h-[340px] sm:rounded-[40px]"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D7E2EA]/50">
              {project.number} · {project.category}
            </span>
            <p className="hero-heading text-2xl font-black uppercase tracking-tight sm:text-4xl">
              Coming Soon
            </p>
            <p className="max-w-md text-xs font-light leading-relaxed text-[#D7E2EA]/60 sm:text-sm">
              Showcase media for {project.name} is being prepared.
            </p>
          </button>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-[2fr_3fr] md:items-stretch">
            <div className="flex flex-col gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onSelectMedia(project, 0)}
                aria-label={`Enlarge ${project.name} preview 1`}
                className="group w-full cursor-pointer overflow-hidden rounded-[40px] bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(120px, 14vw, 200px)' }}
              >
                <img
                  src={project.col1Top}
                  alt={`${project.name} preview 1`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
              <button
                type="button"
                onClick={() => onSelectMedia(project, 1)}
                aria-label={`Enlarge ${project.name} preview 2`}
                className="group w-full cursor-pointer overflow-hidden rounded-[40px] bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(145px, 19vw, 285px)' }}
              >
                <img
                  src={project.col1Bottom}
                  alt={`${project.name} preview 2`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelectMedia(project, 2)}
              aria-label={`Enlarge ${project.name} main showcase`}
              className="group h-[190px] w-full cursor-pointer overflow-hidden rounded-[40px] bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:h-[220px] sm:rounded-[50px] md:h-full md:rounded-[60px]"
            >
              {project.col2IsVideo ? (
                <video
                  src={project.col2Tall}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label={`${project.name} video showcase`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <img
                  src={project.col2Tall}
                  alt={`${project.name} main showcase`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              )}
            </button>
          </div>
        )}
      </motion.article>
    </div>
  );
}

interface DesktopProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelectProject: (project: ProjectItem) => void;
  onSelectMedia: (project: ProjectItem, mediaIndex: number) => void;
}

function DesktopProjectCard({
  project,
  index,
  onSelectProject,
  onSelectMedia,
}: DesktopProjectCardProps) {
  return (
    <FadeIn delay={(index % 2) * 0.08} y={28}>
      <article className="flex h-full flex-col justify-between rounded-[36px] border-2 border-[#D7E2EA] bg-[#0C0C0C]/80 p-5 backdrop-blur-sm xl:rounded-[44px] xl:p-6">
        {/* Top Row */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <span
              className="shrink-0 font-black leading-none text-[#D7E2EA] tabular-nums"
              style={{ fontSize: 'clamp(2.1rem, 3.2vw, 3.2rem)' }}
            >
              {project.number}
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA]/60">
                {project.category}
              </span>
              <h3 className="text-base font-medium uppercase leading-snug tracking-tight text-[#D7E2EA] xl:text-lg">
                {project.name}
              </h3>
            </div>
          </div>

          <div className="shrink-0">
            <LiveProjectButton
              onClick={() => onSelectProject(project)}
              className="!px-5 !py-2 !text-xs"
            />
          </div>
        </div>

        {/* Bottom Row: Coming Soon placeholder or 40% / 60% Image Grid */}
        {project.comingSoon ? (
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            aria-label={`Open live project preview for ${project.name}`}
            className="mt-4 flex h-[268px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[24px] border border-[#D7E2EA]/15 bg-[#121417] px-6 text-center transition-colors duration-200 hover:border-[#D7E2EA]/40 hover:bg-[#16191D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] xl:h-[310px] xl:rounded-[28px]"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D7E2EA]/50">
              {project.number} · {project.category}
            </span>
            <p className="hero-heading text-2xl font-black uppercase tracking-tight xl:text-3xl">
              Coming Soon
            </p>
            <p className="max-w-xs text-xs font-light leading-relaxed text-[#D7E2EA]/60">
              Showcase media for {project.name} is being prepared.
            </p>
          </button>
        ) : (
          <div className="mt-4 grid grid-cols-[2fr_3fr] items-stretch gap-3">
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onSelectMedia(project, 0)}
                aria-label={`Enlarge ${project.name} preview 1`}
                className="group h-[108px] w-full cursor-pointer overflow-hidden rounded-[24px] bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] xl:h-[126px] xl:rounded-[28px]"
              >
                <img
                  src={project.col1Top}
                  alt={`${project.name} preview 1`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
              <button
                type="button"
                onClick={() => onSelectMedia(project, 1)}
                aria-label={`Enlarge ${project.name} preview 2`}
                className="group h-[148px] w-full cursor-pointer overflow-hidden rounded-[24px] bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] xl:h-[172px] xl:rounded-[28px]"
              >
                <img
                  src={project.col1Bottom}
                  alt={`${project.name} preview 2`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelectMedia(project, 2)}
              aria-label={`Enlarge ${project.name} main showcase`}
              className="group h-[268px] w-full cursor-pointer overflow-hidden rounded-[24px] bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] xl:h-[310px] xl:rounded-[28px]"
            >
              {project.col2IsVideo ? (
                <video
                  src={project.col2Tall}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label={`${project.name} video showcase`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <img
                  src={project.col2Tall}
                  alt={`${project.name} main showcase`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              )}
            </button>
          </div>
        )}
      </article>
    </FadeIn>
  );
}

interface ProjectGroupProps {
  title: string;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onSelectMedia: (project: ProjectItem, mediaIndex: number) => void;
  className?: string;
}

function ProjectGroup({
  title,
  projects,
  onSelectProject,
  onSelectMedia,
  className = '',
}: ProjectGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div className={className}>
      <FadeIn delay={0} y={24}>
        <h3
          className="mb-8 text-center font-semibold uppercase tracking-widest text-[#D7E2EA]/85 sm:mb-10 md:mb-12"
          style={{ fontSize: 'clamp(1.05rem, 2.5vw, 2rem)' }}
        >
          {title}
        </h3>
      </FadeIn>

      {/* Mobile & Tablet (< lg): sticky single-column stack */}
      <div ref={containerRef} className="relative mx-auto max-w-6xl lg:hidden">
        {projects.map((project, index) => (
          <StickyProjectCard
            key={`${title}-${project.number}`}
            project={project}
            index={index}
            totalCards={projects.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
            onSelectMedia={onSelectMedia}
          />
        ))}
      </div>

      {/* Desktop (>= lg): 2 columns */}
      <div className="mx-auto hidden max-w-6xl grid-cols-2 gap-6 lg:grid xl:gap-8">
        {projects.map((project, index) => (
          <DesktopProjectCard
            key={`${title}-${project.number}`}
            project={project}
            index={index}
            onSelectProject={onSelectProject}
            onSelectMedia={onSelectMedia}
          />
        ))}
      </div>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onSelectMedia: (project: ProjectItem, mediaIndex: number) => void;
}

export function ProjectsSection({
  onSelectProject,
  onSelectMedia,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative z-10 bg-[linear-gradient(180deg,transparent_0%,#0C0C0C_80px,#0C0C0C_100%)] px-5 pt-14 pb-16 sm:px-8 sm:pt-16 sm:pb-20 md:px-10 md:pt-20 md:pb-24"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-4 text-center font-black uppercase leading-none tracking-tight sm:mb-5"
          style={{ fontSize: 'clamp(1.85rem, 6.5vw, 88px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <ProjectGroup
        title="Book Interior and Layout Design"
        projects={PROJECTS}
        onSelectProject={onSelectProject}
        onSelectMedia={onSelectMedia}
      />

      <ProjectGroup
        title="Video Editing"
        projects={VIDEO_EDITING_PROJECTS}
        onSelectProject={onSelectProject}
        onSelectMedia={onSelectMedia}
        className="mt-14 sm:mt-16 md:mt-20"
      />
    </section>
  );
}
