import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from '../../data/catalog';
import { OmegaFluidOrb } from '../OmegaFluidOrb';

const HERO_EASE = [0.22, 1, 0.36, 1];

/**
 * Capítulo 1: Hero editorial limpio con el Orbe fluido animado Ω como protagonista visual.
 */
export function HeroKeynote({ onStartFree, onViewPlans }) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="plataforma"
      className="relative min-h-screen flex items-center bg-[#06080F] overflow-hidden pt-28 pb-20 lg:py-0"
    >
      {/* Luz direccional azul rey contenida detrás del orbe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
        style={{
          background:
            'radial-gradient(ellipse 46% 52% at 72% 48%, rgba(47, 111, 237, 0.14) 0%, rgba(29, 78, 216, 0.04) 45%, rgba(6, 8, 15, 0) 75%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Columna izquierda: titular monumental + subtítulo + CTAs limpios */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: HERO_EASE }}
          className="lg:col-span-6"
        >
          <h1 className="font-display text-5xl sm:text-7xl xl:text-[82px] font-semibold tracking-[-0.045em] leading-[0.99] text-[#F8FAFC]">
            Cada
            <br />
            hallazgo, con
            <br />
            su prueba.
          </h1>

          <p className="mt-7 text-base sm:text-[17px] text-[#94A3B8] max-w-md leading-relaxed">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-7">
            <button
              type="button"
              onClick={onStartFree}
              className="bg-[#2F6FED] hover:bg-[#3B82F6] text-white h-11 px-6 rounded-xl text-sm font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] transition-all duration-150 active:scale-[0.98]"
            >
              {HERO_CONTENT.ctaPrimary}
            </button>

            <a
              href="#planes"
              onClick={(event) => {
                event.preventDefault();
                onViewPlans();
              }}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#CBD5E1] hover:text-white transition-colors"
            >
              <span>{HERO_CONTENT.ctaSecondary}</span>
              <ArrowRight
                className="w-4 h-4 text-[#94A3B8] group-hover:text-white transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-[3px]"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </motion.div>

        {/* Columna derecha: Orbe fluido animado Ω */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: HERO_EASE }}
          className="lg:col-span-6 flex items-center justify-center lg:justify-end"
        >
          <OmegaFluidOrb className="w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] lg:w-[440px] lg:h-[440px]" />
        </motion.div>
      </div>
    </section>
  );
}
