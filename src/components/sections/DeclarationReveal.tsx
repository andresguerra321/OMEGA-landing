import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { DECLARATION_STEPS, DECLARATION_TEXT } from '../../data/catalog';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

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
  const opacity = useTransform(progress, range, [0.18, 1]);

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
 * Bloque 2: Declaración "No es un antivirus. Es un analista de evidencia."
 * Iluminada palabra por palabra con el scroll + 3 pasos (Lectura, Diagnóstico, Respaldo)
 * unidos por una línea SVG que se dibuja al entrar.
 */
export function DeclarationReveal() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'center 0.45'],
  });

  const sentences = DECLARATION_TEXT.split(/(?<=\.)\s+/);
  const tokens = sentences.flatMap((sentence, sentenceIdx) =>
    sentence.split(' ').map((word, wordIdx) => ({
      key: `${sentenceIdx}-${wordIdx}-${word}`,
      word,
      emphasis: sentenceIdx === 1,
      breakBefore: sentenceIdx > 0 && wordIdx === 0,
    })),
  );

  const total = tokens.length;

  return (
    <section
      id="declaracion"
      ref={sectionRef}
      aria-label="Declaración de producto"
      className="relative bg-[#05070B] py-12 sm:py-16 px-6 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-[32px] sm:text-[48px] lg:text-[64px] font-semibold tracking-[-0.04em] leading-[1.04] max-w-4xl">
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

        {/* 3 pasos unidos por una línea SVG que se dibuja al entrar */}
        <div className="relative mt-8 pt-8">
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute top-[19px] left-0 right-0 h-4"
          >
            <svg
              viewBox="0 0 1000 16"
              fill="none"
              preserveAspectRatio="none"
              className="w-full h-4"
            >
              <line
                x1="8"
                y1="8"
                x2="992"
                y2="8"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <motion.line
                x1="8"
                y1="8"
                x2="992"
                y2="8"
                stroke="#2F6FED"
                strokeWidth="1.5"
                initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: EASE_OUT }}
              />
            </svg>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DECLARATION_STEPS.map((step) => (
              <li key={step.id} className="relative">
                <div className="hidden md:flex items-center mb-5">
                  <span
                    aria-hidden="true"
                    className="relative z-10 w-2.5 h-2.5 rounded-full bg-[#2F6FED] ring-4 ring-[#05070B]"
                  />
                </div>
                <h3 className="font-display text-[24px] font-medium tracking-[-0.03em] text-[#F8FAFC]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[17px] text-[#94A3B8] leading-[1.55] max-w-[36ch]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
