import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { WHATSAPP_MESSAGES, whatsappLink } from '../../data/catalog';

const OmegaThreeOrb = lazy(() =>
  import('../OmegaThreeOrb').then((m) => ({ default: m.OmegaThreeOrb })),
);

/**
 * Bloque 7: Cierre.
 * Orbe Three.js suave subiendo desde abajo, "Omega, la confianza vale." y "Hablar por WhatsApp".
 */
export function FinalKeynote() {
  const sectionRef = useRef(null);
  const [mountOrb, setMountOrb] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setMountOrb(true);
  }, []);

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
      {/* Orbe Three.js suave emergiendo desde el borde inferior */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: eclipseY }}
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[34%] w-[min(620px,115vw)] aspect-square select-none"
      >
        <div
          className="absolute -inset-12 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 60% 25%, rgba(47, 111, 237, 0.28) 0%, rgba(47, 111, 237, 0.08) 40%, rgba(5, 7, 11, 0) 70%)',
          }}
        />
        {mountOrb && (
          <Suspense fallback={null}>
            <OmegaThreeOrb className="relative z-10 w-full h-full opacity-90" />
          </Suspense>
        )}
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
