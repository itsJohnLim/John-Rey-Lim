import { FadeIn } from './FadeIn';

const PILLARS = [
  {
    number: '01',
    label: 'Origin & Base',
    title: 'Dumaguete City, Negros Oriental',
    detail:
      'Grounded in visual craftsmanship and analytical precision across more than a decade of digital design, video storytelling, book formatting, and data operations.',
  },
  {
    number: '02',
    label: 'Creative Rhythm',
    title: 'Design, Story & Structure',
    detail:
      'Driven by clean typography, thoughtful pacing in video edits, organized workflows, and helping authors and brands bring ideas to life smoothly.',
  },
];

interface MySelfSectionProps {
  onOpenMySelf: () => void;
}

export function MySelfSection({ onOpenMySelf }: MySelfSectionProps) {
  return (
    <section
      id="myself"
      className="relative z-10 bg-transparent px-5 pt-8 pb-16 sm:px-8 sm:pt-10 sm:pb-20 md:px-10 md:pt-12 md:pb-24"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-10 text-center font-black uppercase leading-none tracking-tight sm:mb-12 md:mb-14"
          style={{ fontSize: 'clamp(1.85rem, 6.5vw, 88px)' }}
        >
          My Self
        </h2>
      </FadeIn>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {PILLARS.map((item, idx) => (
          <FadeIn key={item.number} delay={idx * 0.1} y={24}>
            <article className="flex h-full flex-col justify-between gap-5 rounded-[32px] border-2 border-[#D7E2EA]/25 bg-[#0C0C0C]/80 p-6 backdrop-blur-sm sm:rounded-[40px] sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-[#D7E2EA]/12 pb-4">
                <span className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/60">
                  {item.label}
                </span>
                <span className="font-black text-xl leading-none text-[#D7E2EA] tabular-nums sm:text-2xl">
                  {item.number}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                <h3
                  className="font-semibold uppercase leading-snug text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1rem, 1.8vw, 1.45rem)' }}
                >
                  {item.title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-[#D7E2EA]/75 sm:text-base">
                  {item.detail}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.18} y={16} className="mt-8 flex justify-center sm:mt-10">
        <button
          type="button"
          onClick={onOpenMySelf}
          className="cursor-pointer rounded-full border-2 border-[#D7E2EA]/40 bg-[#0C0C0C]/85 px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#D7E2EA] transition-all duration-200 hover:border-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] sm:px-9 sm:py-3.5 sm:text-sm"
        >
          View Interactive 35mm Film Strip
        </button>
      </FadeIn>
    </section>
  );
}
