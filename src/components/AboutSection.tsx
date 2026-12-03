import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const EXPERIENCES = [
  {
    title: 'Video Editor - Multimedia and Graphics Specialist — OceanClick Virtual Solutions',
    period: '(May 2022 – July 2023)',
  },
  {
    title: 'Data Analyst — Straive (formerly SPi Global)',
    period: '(December 2014 – September 2018)',
  },
];

export function AboutSection({ onOpenContact }: AboutSectionProps) {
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

        <div className="grid w-full grid-cols-1 items-start gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14 lg:gap-20">
          <AnimatedText
            text="I'm a Multimedia and Graphic Designer, Video Editor, and Data Analyst VA, with over 10 years of combined experience in creative design, digital content production, data analysis, and administrative support. Let's build something incredible together!"
            className="text-center font-medium uppercase leading-relaxed text-[#D7E2EA] md:text-left"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.35rem)' }}
          />

          <FadeIn delay={0.15} y={24} className="w-full">
            <div className="flex flex-col text-center md:text-left">
              {EXPERIENCES.map((exp, idx) => (
                <div
                  key={exp.title}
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
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        <ContactButton onClick={onOpenContact} />
      </div>
    </section>
  );
}
