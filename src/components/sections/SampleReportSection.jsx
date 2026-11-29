import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

const SEAL_HASH = '9a4f8c21d07b4e19c302a8f5e12b';

/**
 * Bloque 4: Informe de muestra (firma de la página y ÚNICA secuencia fija en desktop).
 * 3 estados ligados al scroll:
 * 1. Lectura: frase citada subrayada con barrido izquierda-derecha (clip-path).
 * 2. Diagnóstico: medidor que se llena.
 * 3. Respaldo: hash del sello escrito en mono y aparece "Verificado".
 * En móvil: apilado, sin sticky.
 */
export function SampleReportSection() {
  const sectionRef = useRef(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [isDesktop, setIsDesktop] = useState(false);
  const [typedLength, setTypedLength] = useState(SEAL_HASH.length);
  const [scoreCount, setScoreCount] = useState(94);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Estado 1 (0.00 -> 0.35): barrido clip-path de la cita
  const highlightClip = useTransform(scrollYProgress, [0.05, 0.35], [100, 0]);
  const highlightClipPath = useTransform(highlightClip, (v) => `inset(0 ${v}% 0 0)`);

  // Estado 2 (0.35 -> 0.68): medidor de diagnóstico (0 -> 0.94)
  const meterScale = useTransform(scrollYProgress, [0.35, 0.68], [0, 0.94]);

  // Estado 3 (0.68 -> 0.94): escritura del hash en mono + "Verificado"
  const verifiedOpacity = useTransform(scrollYProgress, [0.88, 0.96], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reducedMotion || !isDesktop) {
      if (typedLength !== SEAL_HASH.length) setTypedLength(SEAL_HASH.length);
      if (scoreCount !== 94) setScoreCount(94);
      return;
    }

    const nextStage = latest < 0.35 ? 0 : latest < 0.68 ? 1 : 2;
    if (nextStage !== activeStage) {
      setActiveStage(nextStage);
    }

    const scoreLocal = Math.max(0, Math.min(1, (latest - 0.35) / 0.33));
    const nextScore = Math.round(scoreLocal * 94);
    if (nextScore !== scoreCount) {
      setScoreCount(nextScore);
    }

    const local = Math.max(0, Math.min(1, (latest - 0.68) / 0.22));
    const nextLen = Math.round(local * SEAL_HASH.length);
    if (nextLen !== typedLength) {
      setTypedLength(nextLen);
    }
  });

  const activeStatic = reducedMotion || !isDesktop;
  const visibleHash = activeStatic ? SEAL_HASH : SEAL_HASH.slice(0, typedLength);

  const stepClass = (index) =>
    activeStatic || activeStage === index
      ? 'opacity-100 transition-opacity duration-300'
      : 'opacity-40 transition-opacity duration-300';

  return (
    <section
      id="informe"
      ref={sectionRef}
      aria-label="Informe de muestra"
      className="relative bg-[#05070B] border-t border-white/[0.06] lg:h-[220vh]"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex items-center py-16 sm:py-20 px-6">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Columna izquierda: 3 estados narrativos con opacidad activa 100% / inactivos 40% */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[32px] sm:text-[40px] lg:text-[64px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#F8FAFC] mb-8">
              Así responde Omega.
            </h2>

            <ol className="space-y-6">
              <li className={stepClass(0)}>
                <h3 className="font-display text-[20px] sm:text-[24px] font-medium tracking-[-0.03em] text-[#F8FAFC]">
                  Lectura
                </h3>
                <p className="mt-1.5 text-[17px] text-[#94A3B8] leading-[1.55]">
                  Subraya la línea exacta del documento o repositorio donde nace el hallazgo.
                </p>
              </li>

              <li className={stepClass(1)}>
                <h3 className="font-display text-[20px] sm:text-[24px] font-medium tracking-[-0.03em] text-[#F8FAFC]">
                  Diagnóstico
                </h3>
                <p className="mt-1.5 text-[17px] text-[#94A3B8] leading-[1.55]">
                  Pondera la evidencia real y asigna un puntaje explicable sobre cien.
                </p>
              </li>

              <li className={stepClass(2)}>
                <h3 className="font-display text-[20px] sm:text-[24px] font-medium tracking-[-0.03em] text-[#F8FAFC]">
                  Respaldo
                </h3>
                <p className="mt-1.5 text-[17px] text-[#94A3B8] leading-[1.55]">
                  Sella el informe con un hash único para comprobar que nadie lo alteró.
                </p>
              </li>
            </ol>
          </div>

          {/* Columna derecha: Marco de producto >= 560 px en desktop */}
          <div className="lg:col-span-7 flex lg:justify-end">
            <div className="omega-glass w-full lg:min-w-[560px] rounded-3xl p-6 sm:p-8 space-y-6">
              {/* Estado 1: Lectura con barrido izquierda-derecha (clip-path) y text-wrap: pretty */}
              <div className="pb-6 border-b border-white/[0.08]">
                <p className="text-[14px] text-[#94A3B8] mb-3">
                  Contrato de servicios, cláusula 8.2, página 14
                </p>
                <p
                  className="text-[17px] sm:text-[18px] text-[#F8FAFC] leading-[1.6]"
                  style={{ textWrap: 'pretty' }}
                >
                  &ldquo;El proveedor descartará los archivos analizados al concluir la sesión,{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10 px-1">
                      sin conservar copias en almacenamiento permanente
                    </span>
                    <motion.span
                      aria-hidden="true"
                      style={
                        activeStatic
                          ? { clipPath: 'inset(0 0% 0 0)' }
                          : { clipPath: highlightClipPath }
                      }
                      className="absolute inset-0 bg-[#2F6FED]/30 border-b-2 border-[#2F6FED] rounded-[4px]"
                    />
                  </span>
                  .&rdquo;
                </p>
              </div>

              {/* Estado 2: Diagnóstico con medidor que se llena */}
              <div className="pb-6 border-b border-white/[0.08]">
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <span className="text-[15px] text-[#94A3B8]">Puntaje de respaldo</span>
                  <span className="font-display text-[24px] font-semibold tracking-[-0.03em] text-[#F8FAFC] tabular-nums">
                    {activeStatic ? 94 : scoreCount} / 100
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                  <motion.div
                    style={
                      activeStatic
                        ? { scaleX: 0.94, transformOrigin: '0% 50%' }
                        : { scaleX: meterScale, transformOrigin: '0% 50%' }
                    }
                    className="h-full w-full rounded-full bg-[#2F6FED]"
                  />
                </div>
              </div>

              {/* Estado 3: Respaldo con hash en mono y estado Verificado a escala legible */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[14px] text-[#94A3B8]">Sello de integridad</p>
                  <p
                    data-testid="sample-seal-hash"
                    className="mt-1 font-mono text-[15px] sm:text-[16px] text-[#F8FAFC] tracking-tight break-all"
                  >
                    {visibleHash || '\u00A0'}
                  </p>
                </div>

                <motion.span
                  style={activeStatic ? { opacity: 1 } : { opacity: verifiedOpacity }}
                  className="font-display text-[16px] sm:text-[18px] font-semibold text-[#2F6FED] shrink-0"
                >
                  Verificado
                </motion.span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
