import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { DECLARATION_SEGMENTS } from '../../data/stageData';

interface ScrollWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  emphasis: boolean;
  reducedMotion: boolean;
}

function ScrollWord({
  word,
  progress,
  range,
  emphasis,
  reducedMotion,
}: ScrollWordProps) {
  const opacity = useTransform(progress, range, [0.16, 1]);

  return (
    <motion.span
      style={reducedMotion ? undefined : { opacity }}
      className={`inline-block mr-[0.26em] ${
        emphasis ? 'text-[#F8FAFC]' : 'text-[#94A3B8]'
      }`}
    >
      {word}
    </motion.span>
  );
}

/**
 * Declaración tipográfica iluminada palabra por palabra con el scroll.
 */
export function DeclarationReveal() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'center 0.42'],
  });

  const tokens = DECLARATION_SEGMENTS.flatMap((segment, segmentIdx) =>
    segment.text.split(' ').map((word, wordIdx) => ({
      key: `${segmentIdx}-${wordIdx}-${word}`,
      word,
      emphasis: Boolean(segment.emphasis),
      breakBefore: segmentIdx > 0 && wordIdx === 0,
    })),
  );

  const total = tokens.length;

  return (
    <section
      ref={sectionRef}
      aria-label="Declaración de producto"
      className="relative bg-[#05070B] py-28 sm:py-36 md:py-44 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2F6FED] mb-6">
          Propósito
        </p>

        <h2 className="text-section-display font-semibold text-balance">
          {tokens.map((token, idx) => {
            const start = idx / total;
            const end = Math.min(1, (idx + 1.15) / total);
            return (
              <span key={token.key}>
                {token.breakBefore ? <br className="hidden sm:inline" /> : null}
                <ScrollWord
                  word={token.word}
                  progress={scrollYProgress}
                  range={[start, end]}
                  emphasis={token.emphasis}
                  reducedMotion={reducedMotion}
                />
              </span>
            );
          })}
        </h2>
      </div>
    </section>
  );
}
