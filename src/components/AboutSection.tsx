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
      {/* Top-left: Moon icon */}
      <div className="pointer-events-none absolute top-[4%] left-[1%] w-[120px] select-none sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="Decorative 3D moon"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-left: 3D object */}
      <div className="pointer-events-none absolute bottom-[8%] left-[3%] w-[100px] select-none sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt="Decorative 3D shape"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain"
          />
        </FadeIn>
      </div>

      {/* Top-right: Lego icon */}
      <div className="pointer-events-none absolute top-[4%] right-[1%] w-[120px] select-none sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="Decorative 3D brick"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-right: 3D group */}
      <div className="pointer-events-none absolute right-[3%] bottom-[8%] w-[130px] select-none sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt="Decorative 3D cluster"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain"
          />
        </FadeIn>
      </div>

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
