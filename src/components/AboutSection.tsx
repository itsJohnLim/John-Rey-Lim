import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center gap-16 text-center sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(1.85rem, 6.5vw, 88px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text="I'm a Multimedia and Graphic Designer, Video Editor, and Data Analyst VA, with over 10 years of combined experience in creative design, digital content production, data analysis, and administrative support. Let's build something incredible together!"
            className="max-w-[600px] text-center font-medium uppercase leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <ContactButton onClick={onOpenContact} />
      </div>
    </section>
  );
}
