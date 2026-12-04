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
  summary: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Nextlevel Studio',
    category: 'Client',
    col1Top:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
    col1Bottom:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    col2Tall:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    summary:
      'Complete 3D spatial art direction, interactive motion language, and digital brand launch for Nextlevel Studio.',
  },
  {
    number: '02',
    name: 'Aura Brand Identity',
    category: 'Personal',
    col1Top:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
    col1Bottom:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    col2Tall:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    summary:
      'Sculptural material study, tactile 3D product renders, and cohesive visual identity system for Aura.',
  },
  {
    number: '03',
    name: 'Solaris Digital',
    category: 'Client',
    col1Top:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
    col1Bottom:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    col2Tall:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    summary:
      'Photorealistic architectural lighting, kinetic web design, and bespoke 3D assets crafted for Solaris Digital.',
  },
];

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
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
        className="relative mx-auto w-full max-w-6xl origin-top rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-7"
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

        {/* Bottom Row: 40% / 60% Image Grid */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-[2fr_3fr] md:items-stretch">
          <div className="flex flex-col gap-3 sm:gap-4">
            <img
              src={project.col1Top}
              alt={`${project.name} preview 1`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full rounded-[40px] bg-[#161616] object-cover sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(120px, 14vw, 200px)' }}
            />
            <img
              src={project.col1Bottom}
              alt={`${project.name} preview 2`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full rounded-[40px] bg-[#161616] object-cover sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(145px, 19vw, 285px)' }}
            />
          </div>

          <div className="h-full">
            <img
              src={project.col2Tall}
              alt={`${project.name} main showcase`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-[190px] w-full rounded-[40px] bg-[#161616] object-cover sm:h-[220px] sm:rounded-[50px] md:h-full md:rounded-[60px]"
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

interface DesktopProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelectProject: (project: ProjectItem) => void;
}

function DesktopProjectCard({
  project,
  index,
  onSelectProject,
}: DesktopProjectCardProps) {
  return (
    <FadeIn delay={(index % 2) * 0.08} y={28}>
      <article className="flex h-full flex-col justify-between rounded-[36px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 xl:rounded-[44px] xl:p-6">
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
              <h3 className="truncate text-lg font-medium uppercase leading-tight tracking-tight text-[#D7E2EA] xl:text-xl">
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

        {/* Bottom Row: 40% / 60% Image Grid */}
        <div className="mt-4 grid grid-cols-[2fr_3fr] items-stretch gap-3">
          <div className="flex flex-col gap-3">
            <img
              src={project.col1Top}
              alt={`${project.name} preview 1`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-[108px] w-full rounded-[24px] bg-[#161616] object-cover xl:h-[126px] xl:rounded-[28px]"
            />
            <img
              src={project.col1Bottom}
              alt={`${project.name} preview 2`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-[148px] w-full rounded-[24px] bg-[#161616] object-cover xl:h-[172px] xl:rounded-[28px]"
            />
          </div>

          <div className="h-[268px] xl:h-[310px]">
            <img
              src={project.col2Tall}
              alt={`${project.name} main showcase`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-[24px] bg-[#161616] object-cover xl:rounded-[28px]"
            />
          </div>
        </div>
      </article>
    </FadeIn>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-16 md:px-10 md:pt-12 md:pb-20"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-10 text-center font-black uppercase leading-none tracking-tight sm:mb-12 md:mb-14"
          style={{ fontSize: 'clamp(1.85rem, 6.5vw, 88px)' }}
        >
          Project
        </h2>
      </FadeIn>

      {/* Mobile & Tablet (< lg): sticky single-column stack */}
      <div ref={containerRef} className="relative mx-auto max-w-6xl lg:hidden">
        {PROJECTS.map((project, index) => (
          <StickyProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>

      {/* Desktop (>= lg): 2 columns */}
      <div className="mx-auto hidden max-w-6xl grid-cols-2 gap-6 lg:grid xl:gap-8">
        {PROJECTS.map((project, index) => (
          <DesktopProjectCard
            key={project.number}
            project={project}
            index={index}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
