import { useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
}

export interface TextSegment {
  text: string;
  className?: string;
}

interface AnimatedTextProps {
  text?: string;
  segments?: TextSegment[];
  className?: string;
  style?: CSSProperties;
}

export function AnimatedText({ text, segments, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const resolvedSegments: TextSegment[] = segments ?? (text ? [{ text }] : []);
  const totalChars = Math.max(
    1,
    resolvedSegments.reduce((sum, seg) => sum + Array.from(seg.text).length, 0),
  );
  let charCursor = 0;

  return (
    <p ref={containerRef} className={className} style={style}>
      {resolvedSegments.map((segment, segIndex) => {
        const tokens = segment.text.split(/(\s+)/);
        return (
          <span key={`seg-${segIndex}`} className={segment.className}>
            {tokens.map((token, tokenIndex) => {
              if (!token) return null;
              if (/^\s+$/.test(token)) {
                charCursor += Array.from(token).length;
                return <span key={`sp-${segIndex}-${tokenIndex}`}>{token}</span>;
              }
              const wordChars = Array.from(token);
              return (
                <span key={`w-${segIndex}-${tokenIndex}`} className="inline-block whitespace-nowrap">
                  {wordChars.map((char, charIndex) => {
                    const start = charCursor / totalChars;
                    const end = (charCursor + 1) / totalChars;
                    charCursor += 1;
                    return (
                      <AnimatedChar
                        key={charIndex}
                        char={char}
                        progress={scrollYProgress}
                        range={[start, end]}
                      />
                    );
                  })}
                </span>
              );
            })}
          </span>
        );
      })}
    </p>
  );
}
