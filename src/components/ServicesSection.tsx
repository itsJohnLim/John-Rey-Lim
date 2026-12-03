import { FadeIn } from './FadeIn';

const SERVICES = [
  {
    number: '01',
    name: 'Book Interior Design',
    description:
      'Clean, readable print and digital book formatting with balanced typography, margins, and chapter layouts ready for publishing.',
  },
  {
    number: '02',
    name: 'Video Editing',
    description:
      'Short- and long-form video editing for YouTube, Instagram, TikTok, and LinkedIn with pacing, captions, and storytelling built for engagement.',
  },
  {
    number: '03',
    name: 'Thumbnail Design',
    description:
      'High-contrast, click-worthy YouTube and social thumbnails crafted with strong visual hierarchy and clear focal points.',
  },
  {
    number: '04',
    name: 'Data Analyst VA',
    description:
      'Accurate data entry, spreadsheet organization, file analysis, and virtual assistance to keep workflows and reporting running smoothly.',
  },
  {
    number: '05',
    name: 'SEO and Digital Marketing',
    description:
      'YouTube SEO optimization, keyword research, metadata structuring, and digital content strategies that help channels and brands grow.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] bg-white px-5 pt-20 pb-28 sm:rounded-t-[50px] sm:px-8 sm:pt-24 sm:pb-36 md:rounded-t-[60px] md:px-10 md:pt-32 md:pb-44"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(1.85rem, 6.5vw, 88px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:gap-10 sm:py-10 md:gap-16 md:py-12"
              style={{
                borderBottom:
                  i < SERVICES.length - 1 ? '1px solid rgba(12, 12, 12, 0.15)' : 'none',
              }}
            >
              <span
                className="shrink-0 font-black leading-none text-[#0C0C0C] tabular-nums"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>

              <div className="flex flex-1 flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase leading-tight text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
