import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { HERO_CONTENT, WHATSAPP_MESSAGES, whatsappLink } from '../../data/catalog';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Bloque 1: Hero monumental.
 * Eclipse de ~1100 px desplazado a la derecha con tratamiento luminoso de limbo superior derecho,
 * secuencia de carga única, respiración 8 s y panel de producto (máx. 760 px) anclado a la izquierda con fade inferior.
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

  const eclipseParallaxY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  return (
    <section
      id="plataforma"
      ref={sectionRef}
      className="relative min-h-[700px] lg:min-h-[780px] flex flex-col justify-between bg-[#05070B] overflow-hidden pt-24 sm:pt-28 pb-0"
    >
      {/* Plano medio: Eclipse monumental (~1100 px) desplazado parcialmente fuera de pantalla a la derecha */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: eclipseParallaxY }}
        className="pointer-events-none absolute -top-[160px] right-[-520px] sm:right-[-360px] lg:right-[-220px] w-[1100px] h-[1100px] select-none"
      >
        <motion.div
          initial={skipEntrance ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="relative w-full h-full"
        >
          <div className="omega-eclipse-breathe relative w-full h-full">
            {/* Halo atmosférico cobalto */}
            <div
              className="absolute -inset-16 rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 68% 18%, rgba(47, 111, 237, 0.34) 0%, rgba(47, 111, 237, 0.12) 38%, rgba(5, 7, 11, 0) 68%)',
              }}
            />
            {/* Cuerpo obsidiana del eclipse con brillo interior en el limbo */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 68% 16%, rgba(47, 111, 237, 0.26) 0%, rgba(11, 16, 27, 0.94) 44%, #05070B 78%)',
                boxShadow:
                  '0 0 140px rgba(47, 111, 237, 0.32), inset 16px 0 44px rgba(47, 111, 237, 0.18), inset -12px 10px 42px rgba(147, 197, 253, 0.28), inset 0 -24px 60px rgba(2, 4, 8, 0.96)',
              }}
            />
            {/* Borde luminoso del eclipse */}
            <div
              className="absolute inset-0 rounded-full border-[1.5px] border-[rgba(147,197,253,0.48)]"
              style={{
                maskImage:
                  'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 45%, transparent 78%)',
                WebkitMaskImage:
                  'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 45%, transparent 78%)',
              }}
            />

            {/* Círculo interior con aura azul en movimiento alrededor del emblema blanco Ω */}
            <div className="hidden md:flex absolute inset-0 items-center justify-center pr-28 pb-16">
              <div className="relative flex items-center justify-center w-36 h-36 rounded-full">
                {/* Aura azul suave detrás del círculo interior */}
                <div
                  className="absolute -inset-6 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(47, 111, 237, 0.36) 0%, rgba(47, 111, 237, 0.14) 48%, rgba(5, 7, 11, 0) 76%)',
                  }}
                />
                {/* Aro azul en movimiento lento alrededor del círculo interior */}
                <div className="omega-orb-ring-mask absolute inset-0 rounded-full overflow-hidden">
                  <div
                    className="omega-aura-spin absolute -inset-1/2"
                    style={{
                      background:
                        'conic-gradient(from 0deg, transparent 0deg, rgba(47,111,237,0.9) 70deg, rgba(147,197,253,0.85) 110deg, rgba(47,111,237,0.3) 160deg, transparent 220deg, transparent 360deg)',
                    }}
                  />
                </div>
                <div className="relative z-10 flex items-center justify-center w-[138px] h-[138px] rounded-full bg-[#05070B]/85 border border-white/[0.08]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-12 h-12 text-[#FFFFFF] drop-shadow-[0_0_20px_rgba(47,111,237,0.55)]"
                  >
                    <path
                      d="M5 18.5H9.2V16.2C7.4 14.9 6.3 12.9 6.3 10.6C6.3 7.3 8.85 4.8 12 4.8C15.15 4.8 17.7 7.3 17.7 10.6C17.7 12.9 16.6 14.9 14.8 16.2V18.5H19"
                      stroke="currentColor"
                      strokeWidth={1.85}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Contenido principal alineado a la izquierda */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 flex-1 flex flex-col justify-center py-8">
        <div className="max-w-4xl">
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
            maskImage: 'linear-gradient(180deg, #000 0%, #000 84%, rgba(0,0,0,0.45) 95%, transparent 100%)',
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
