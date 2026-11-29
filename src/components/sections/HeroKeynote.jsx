import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { HERO_CONTENT } from '../../data/catalog';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Bloque 1: Hero monumental.
 * Eclipse (~110vh, desplazado a la derecha, respiración 8 s) con limbo cobalto arriba a la derecha,
 * secuencia de carga única y panel de producto asomando abajo con 3 filas alineadas.
 */
export function HeroKeynote({ onStartFree, onViewSample }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const eclipseParallaxY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  return (
    <section
      id="plataforma"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#05070B] overflow-hidden pt-32 sm:pt-36 pb-0"
    >
      {/* Plano medio: Eclipse monumental (~110vh) desplazado a la derecha */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: eclipseParallaxY }}
        className="pointer-events-none absolute -top-[10vh] right-[-34vw] sm:right-[-20vw] lg:right-[-10vw] w-[110vh] h-[110vh] select-none"
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="relative w-full h-full"
        >
          <div className="omega-eclipse-breathe relative w-full h-full">
            {/* Halo atmosférico cobalto — única fuente de luz arriba a la derecha */}
            <div
              className="absolute -inset-16 rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 74% 24%, rgba(47, 111, 237, 0.36) 0%, rgba(47, 111, 237, 0.12) 34%, rgba(5, 7, 11, 0) 68%)',
              }}
            />
            {/* Cuerpo obsidiana del eclipse */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 74% 24%, rgba(47, 111, 237, 0.24) 0%, rgba(11, 16, 27, 0.94) 36%, #05070B 72%)',
                boxShadow:
                  'inset -16px 14px 48px rgba(147, 197, 253, 0.22), inset 24px -24px 72px rgba(2, 4, 8, 0.96)',
              }}
            />
            {/* Limbo cobalto especular arriba a la derecha */}
            <div
              className="absolute inset-0 rounded-full border border-[#2F6FED]/55"
              style={{
                maskImage:
                  'linear-gradient(225deg, #000 0%, rgba(0,0,0,0.45) 32%, transparent 62%)',
                WebkitMaskImage:
                  'linear-gradient(225deg, #000 0%, rgba(0,0,0,0.45) 32%, transparent 62%)',
              }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Contenido principal alineado a la izquierda */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 flex-1 flex flex-col justify-center py-12">
        <div className="max-w-4xl">
          <h1 className="font-display text-[40px] sm:text-[64px] lg:text-[96px] font-semibold tracking-[-0.04em] leading-[0.98] text-[#F8FAFC]">
            {HERO_CONTENT.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.12 + index * 0.07,
                    ease: EASE_OUT,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease: EASE_OUT }}
            className="mt-8 text-[17px] sm:text-[18px] text-[#94A3B8] max-w-[54ch] leading-[1.6]"
          >
            {HERO_CONTENT.subtitle}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={onStartFree}
              className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-2xl bg-[#2F6FED] hover:bg-[#3B7BF2] text-[#F8FAFC] text-[15px] font-medium shadow-[0_0_32px_rgba(47,111,237,0.42),inset_0_1px_0_rgba(255,255,255,0.22)] transition-transform duration-150 active:scale-[0.98] cursor-pointer"
            >
              {HERO_CONTENT.ctaPrimary}
            </button>

            <a
              href="#informe"
              onClick={(event) => {
                event.preventDefault();
                onViewSample();
              }}
              className="inline-flex items-center min-h-[44px] px-2 text-[15px] font-medium text-[#F8FAFC] hover:text-[#94A3B8] transition-colors duration-150"
            >
              {HERO_CONTENT.ctaSecondary}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Primer plano: Panel de producto asomando abajo con 3 filas alineadas */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.42, ease: EASE_OUT }}
        className="relative z-10 max-w-6xl mx-auto w-full px-6 pt-6"
      >
        <div className="omega-glass rounded-t-3xl border-b-0 overflow-hidden">
          <div className="divide-y divide-white/[0.08]">
            {HERO_CONTENT.productRows.map((row) => (
              <div
                key={row.space}
                className="grid grid-cols-1 sm:grid-cols-[180px_1fr] items-baseline gap-2 sm:gap-8 px-6 sm:px-8 py-4 sm:py-5"
              >
                <span className="font-display text-[15px] sm:text-[18px] font-medium tracking-[-0.02em] text-[#F8FAFC]">
                  {row.space}
                </span>
                <span className="text-[15px] sm:text-[17px] text-[#94A3B8]">
                  {row.result}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
