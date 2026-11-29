import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Capítulo final: Cierre monumental "Omega, la confianza vale."
 * con el eclipse obsidiana-azul rey elevándose desde el borde inferior.
 */
export function FinalKeynote({ onStartFree, onRequestPilot }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });

  const eclipseY = useTransform(scrollYProgress, [0, 1], [90, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[78vh] flex flex-col items-center justify-center pt-28 pb-36 px-6 bg-[#05070B] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Eclipse obsidiana-azul rey emergiendo desde el borde inferior */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: eclipseY }}
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[52%] w-[min(920px,135vw)] aspect-square select-none"
      >
        <div
          className="absolute -inset-12 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 18%, rgba(47, 111, 237, 0.28) 0%, rgba(29, 78, 216, 0.08) 38%, rgba(5, 7, 11, 0) 68%)',
          }}
        />
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 14%, rgba(30, 58, 138, 0.30) 0%, rgba(10, 18, 36, 0.94) 44%, #05070B 78%)',
            boxShadow:
              'inset 0 2px 34px rgba(147, 197, 253, 0.24), inset 0 -24px 60px rgba(2, 4, 8, 0.95)',
          }}
        />
        <div
          className="absolute inset-0 rounded-full border border-[#60A5FA]/32"
          style={{
            maskImage:
              'linear-gradient(180deg, #000 0%, rgba(0,0,0,0.45) 36%, transparent 66%)',
            WebkitMaskImage:
              'linear-gradient(180deg, #000 0%, rgba(0,0,0,0.45) 36%, transparent 66%)',
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <h2 className="font-display text-5xl sm:text-7xl md:text-[80px] font-semibold tracking-[-0.045em] leading-[1.0] text-[#F8FAFC]">
          Omega,
          <br />
          la confianza vale.
        </h2>

        <div className="mt-14 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onStartFree}
            className="inline-flex items-center justify-center rounded-xl bg-[#2F6FED] hover:bg-[#3B7BF2] text-white h-11 px-7 text-sm font-medium shadow-[0_0_32px_rgba(47,111,237,0.48),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-150 active:scale-[0.97]"
          >
            Crear cuenta gratis
          </button>

          <p className="text-xs text-[#64748B]">
            Sin permanencias. Cancela cuando quieras.
          </p>

          <button
            type="button"
            onClick={onRequestPilot}
            className="text-xs text-[#94A3B8] hover:text-[#F8FAFC] underline underline-offset-4 decoration-white/20 hover:decoration-white/60 transition-colors"
          >
            Solicitar piloto corporativo
          </button>
        </div>
      </div>
    </section>
  );
}
