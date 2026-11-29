import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { WHATSAPP_MESSAGES, whatsappLink } from '../../data/catalog';

/**
 * Bloque 7: Cierre.
 * El eclipse sube desde abajo, "Omega, la confianza vale." y el botón "Hablar por WhatsApp".
 * Sin microtexto.
 */
export function FinalKeynote() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });

  const eclipseY = useTransform(scrollYProgress, [0, 1], [80, 0]);

  return (
    <section
      ref={sectionRef}
      aria-label="Cierre"
      className="relative min-h-[340px] sm:min-h-[380px] flex flex-col items-center justify-center py-12 sm:py-16 px-6 bg-[#05070B] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Eclipse subiendo desde el borde inferior, iluminado desde arriba a la derecha */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: eclipseY }}
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[54%] w-[min(880px,130vw)] aspect-square select-none"
      >
        <div
          className="absolute -inset-12 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 68% 18%, rgba(47, 111, 237, 0.28) 0%, rgba(47, 111, 237, 0.08) 38%, rgba(5, 7, 11, 0) 68%)',
          }}
        />
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 68% 16%, rgba(47, 111, 237, 0.22) 0%, rgba(11, 16, 27, 0.94) 44%, #05070B 78%)',
            boxShadow:
              'inset -8px 6px 36px rgba(147, 197, 253, 0.22), inset 0 -24px 60px rgba(2, 4, 8, 0.96)',
          }}
        />
        <div
          className="absolute inset-0 rounded-full border border-[#2F6FED]/45"
          style={{
            maskImage:
              'linear-gradient(215deg, #000 0%, rgba(0,0,0,0.45) 36%, transparent 66%)',
            WebkitMaskImage:
              'linear-gradient(215deg, #000 0%, rgba(0,0,0,0.45) 36%, transparent 66%)',
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto w-full text-center flex flex-col items-center">
        <h2 className="font-display text-[40px] sm:text-[64px] lg:text-[96px] font-semibold tracking-[-0.04em] leading-[0.98] text-[#F8FAFC]">
          Omega,
          <br />
          la confianza vale.
        </h2>

        <div className="mt-8">
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hablar por WhatsApp, se abre en una pestaña nueva"
            className="inline-flex items-center justify-center rounded-2xl bg-[#2F6FED] hover:bg-[#3B7BF2] text-[#FFFFFF] min-h-[44px] px-7 text-[15px] font-medium shadow-[0_0_32px_rgba(47,111,237,0.42),inset_0_1px_0_rgba(255,255,255,0.22)] transition-transform duration-150 active:scale-[0.98]"
          >
            Hablar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
