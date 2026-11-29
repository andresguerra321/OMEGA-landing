import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { HERO_CONTENT, WHATSAPP_MESSAGES, whatsappLink } from '../../data/catalog';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Bloque 1: Hero.
 * Esfera obsidiana de vidrio esculpido en Tailwind CSS con estelas cobalto fluidas detrás,
 * destello especular en el borde, emblema blanco Ω y panel de producto (máx. 760 px) abajo.
 */
export function HeroKeynote({ onViewSample }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isPrerendered =
    typeof document !== 'undefined' &&
    document.getElementById('root')?.dataset?.prerendered === 'true';
  const skipEntrance = Boolean(reducedMotion || isPrerendered);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const sphereParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  return (
    <section
      id="plataforma"
      ref={sectionRef}
      className="relative min-h-[700px] lg:min-h-[780px] flex flex-col justify-between bg-[#05070B] overflow-hidden pt-24 sm:pt-28 pb-0"
    >
      {/* Plano medio: estelas cobalto fluidas + esfera de vidrio esculpido */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: sphereParallaxY }}
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <motion.div
          initial={skipEntrance ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="relative w-full h-full max-w-6xl mx-auto"
        >
          {/* Estelas atmosféricas azules detrás de la esfera */}
          <div className="hidden md:block absolute right-[-8%] top-[6%] w-[720px] h-[520px]">
            <div
              className="omega-eclipse-breathe absolute inset-0 rounded-full blur-3xl opacity-80"
              style={{
                background:
                  'radial-gradient(ellipse 65% 45% at 62% 48%, rgba(47, 111, 237, 0.28) 0%, rgba(47, 111, 237, 0.08) 52%, transparent 78%)',
                transform: 'rotate(-18deg)',
              }}
            />
            <div
              className="omega-aura-spin absolute inset-12 rounded-full blur-2xl opacity-55"
              style={{
                background:
                  'conic-gradient(from 40deg, transparent 0deg, rgba(96, 165, 250, 0.26) 45deg, transparent 110deg, rgba(47, 111, 237, 0.22) 210deg, transparent 275deg, transparent 360deg)',
              }}
            />
          </div>

          {/* Esfera de vidrio obsidiana con aro luminoso cobalto */}
          <div className="hidden md:flex absolute right-[4%] lg:right-[6%] top-[18%] w-[320px] h-[320px] lg:w-[370px] lg:h-[370px] items-center justify-center">
            {/* Aura exterior cobalto */}
            <div
              className="omega-eclipse-breathe absolute -inset-10 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(47, 111, 237, 0.34) 0%, rgba(47, 111, 237, 0.12) 46%, rgba(5, 7, 11, 0) 72%)',
              }}
            />

            {/* Aro luminoso en rotación lenta alrededor de la esfera */}
            <div className="omega-orb-ring-mask absolute -inset-[2px] rounded-full overflow-hidden">
              <div
                className="omega-aura-spin absolute -inset-1/2"
                style={{
                  background:
                    'conic-gradient(from 210deg, rgba(47,111,237,0.4) 0deg, rgba(147,197,253,0.95) 55deg, rgba(255,255,255,0.85) 75deg, rgba(47,111,237,0.55) 120deg, rgba(47,111,237,0.18) 230deg, rgba(47,111,237,0.4) 360deg)',
                }}
              />
            </div>

            {/* Cuerpo de vidrio obsidiana */}
            <div
              className="relative w-full h-full rounded-full overflow-hidden border border-[rgba(147,197,253,0.48)]"
              style={{
                background:
                  'radial-gradient(circle at 65% 24%, rgba(47, 111, 237, 0.24) 0%, rgba(11, 16, 27, 0.94) 48%, #05070B 82%)',
                boxShadow:
                  '0 0 80px rgba(47, 111, 237, 0.38), inset 0 0 36px rgba(47, 111, 237, 0.32), inset 0 -24px 48px rgba(2, 4, 8, 0.95)',
              }}
            >
              {/* Reflejo especular superior de domo de vidrio */}
              <div
                className="absolute inset-x-8 top-4 h-1/2 rounded-full opacity-60"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(147, 197, 253, 0.06) 45%, transparent 100%)',
                }}
              />

              {/* Destello puntual en el borde superior izquierdo */}
              <div
                className="absolute top-[11%] left-[15%] w-6 h-6 rounded-full blur-[3px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(147,197,253,0.45) 45%, transparent 75%)',
                }}
              />

              {/* Emblema blanco Ω centrado */}
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-16 h-16 text-[#FFFFFF] drop-shadow-[0_0_24px_rgba(147,197,253,0.75)]"
                >
                  <path
                    d="M5 18.5H9.2V16.2C7.4 14.9 6.3 12.9 6.3 10.6C6.3 7.3 8.85 4.8 12 4.8C15.15 4.8 17.7 7.3 17.7 10.6C17.7 12.9 16.6 14.9 14.8 16.2V18.5H19"
                    stroke="currentColor"
                    strokeWidth={1.9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Contenido principal alineado a la izquierda */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 flex-1 flex flex-col justify-center py-8">
        <div className="max-w-3xl">
          <h1 className="font-display text-[40px] sm:text-[64px] lg:text-[96px] font-semibold tracking-[-0.04em] leading-[0.98] text-[#F8FAFC]">
            {HERO_CONTENT.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={skipEntrance ? false : { y: '100%', opacity: 0 }}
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
            initial={skipEntrance ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease: EASE_OUT }}
            className="mt-6 text-[17px] sm:text-[18px] text-[#94A3B8] max-w-[54ch] leading-[1.6]"
          >
            {HERO_CONTENT.subtitle}
          </motion.p>

          <motion.div
            initial={skipEntrance ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap items-center gap-6"
          >
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hablar por WhatsApp, se abre en una pestaña nueva"
              className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-2xl bg-[#2F6FED] hover:bg-[#3B7BF2] text-[#FFFFFF] text-[15px] font-medium shadow-[0_0_32px_rgba(47,111,237,0.42),inset_0_1px_0_rgba(255,255,255,0.22)] transition-transform duration-150 active:scale-[0.98]"
            >
              {HERO_CONTENT.ctaPrimary}
            </a>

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

      {/* Primer plano: Panel de producto máx. 760 px anclado a la izquierda, con fade inferior */}
      <motion.div
        initial={skipEntrance ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.42, ease: EASE_OUT }}
        className="relative z-10 max-w-6xl mx-auto w-full px-6 pt-4"
      >
        <div
          className="omega-glass w-full max-w-[760px] rounded-t-3xl border-b-0 overflow-hidden pb-2"
          style={{
            maskImage:
              'linear-gradient(180deg, #000 0%, #000 84%, rgba(0,0,0,0.45) 95%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(180deg, #000 0%, #000 84%, rgba(0,0,0,0.45) 95%, transparent 100%)',
          }}
        >
          <div className="divide-y divide-white/[0.08]">
            {HERO_CONTENT.productRows.map((row) => (
              <div
                key={row.space}
                className="grid grid-cols-1 sm:grid-cols-[160px_1fr] items-baseline gap-1 sm:gap-8 px-6 sm:px-8 py-3.5 sm:py-4"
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
