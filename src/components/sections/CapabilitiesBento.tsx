import { useCallback, useEffect, useRef, useState } from 'react';
import type Lenis from 'lenis';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { OMEGA_VECTOR_PATH } from '../OmegaSculptedOrb';

export type EvidenceStepIndex = 0 | 1 | 2;

export interface CapabilitiesBentoProps {
  lenis?: Lenis | null;
  onViewSample?: () => void;
}

const STEP_LABELS: readonly { readonly index: EvidenceStepIndex; readonly label: string }[] = [
  { index: 0, label: 'Lectura' },
  { index: 1, label: 'Diagnóstico' },
  { index: 2, label: 'Respaldo' },
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Experiencia de scroll-parallax fluido en 3 capas impulsada por Lenis (CERO GSAP):
 * - Capa Fondo (0.3x): resplandor azul rey y número monumental 01 / 02 / 03.
 * - Capa Central (1.0x): 3 tarjetas flotantes independientes con relevo en profundidad.
 * - Capa Primer Plano (1.35x): micro-satélites flotantes de confianza.
 */
export function CapabilitiesBento({
  lenis,
  onViewSample,
}: CapabilitiesBentoProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const fgLayerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeStep, setActiveStep] = useState<EvidenceStepIndex>(0);
  const reducedMotion = Boolean(useReducedMotion());

  const getScrollBounds = useCallback(() => {
    const section = sectionRef.current;
    if (!section || typeof window === 'undefined') {
      return { startY: 0, range: 1 };
    }
    const rect = section.getBoundingClientRect();
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const vh = window.innerHeight || 900;
    const startY = rect.top + scrollTop;
    const range = Math.max(1, section.offsetHeight - vh);
    return { startY, range };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current) return undefined;

    const applyParallax = (currentScroll?: number) => {
      const section = sectionRef.current;
      if (!section) return;

      const isDesktop =
        typeof window.matchMedia === 'function'
          ? window.matchMedia('(min-width: 1024px)').matches
          : false;

      if (!isDesktop || reducedMotion) {
        section.style.setProperty('--progress', '0');
        return;
      }

      const { startY, range } = getScrollBounds();
      const y =
        typeof currentScroll === 'number'
          ? currentScroll
          : window.scrollY || window.pageYOffset || 0;
      const progress = clamp01((y - startY) / range);

      // Escritura directa en DOM (120 FPS sin re-renders por frame)
      section.style.setProperty('--progress', progress.toFixed(4));

      const nextStep: EvidenceStepIndex =
        progress < 0.33 ? 0 : progress < 0.66 ? 1 : 2;
      setActiveStep((prev) => (prev === nextStep ? prev : nextStep));

      // Capa Fondo (velocidad 0.3x)
      if (bgLayerRef.current) {
        const bgY = Math.round((progress - 0.5) * -90 * 0.3 * 10) / 10;
        bgLayerRef.current.style.transform = `translate3d(0, ${bgY}px, 0)`;
      }

      // Capa Primer Plano (velocidad 1.35x)
      if (fgLayerRef.current) {
        const fgY = Math.round((progress - 0.5) * -140 * 1.35 * 10) / 10;
        fgLayerRef.current.style.transform = `translate3d(0, ${fgY}px, 0)`;
      }

      // Capa Central (velocidad 1.0x — relevo de 3 tarjetas)
      const segments: readonly [number, number][] = [
        [0, 0.36],
        [0.3, 0.7],
        [0.64, 1.0],
      ];

      segments.forEach(([segStart, segEnd], idx) => {
        const card = cardRefs.current[idx];
        if (!card) return;
        const segLen = segEnd - segStart;
        const local = (progress - segStart) / segLen;

        let translateY = 0;
        let scale = 1;
        let opacity = 1;

        if (idx === 0 && progress <= 0.18) {
          translateY = 0;
          scale = 1;
          opacity = 1;
        } else if (idx === 2 && progress >= 0.82) {
          translateY = 0;
          scale = 1;
          opacity = 1;
        } else if (local < 0) {
          translateY = 56;
          scale = 0.96;
          opacity = 0;
        } else if (local > 1) {
          translateY = -56;
          scale = 0.98;
          opacity = 0;
        } else if (local < 0.25) {
          const t = easeOutCubic(local / 0.25);
          translateY = (1 - t) * 48;
          scale = 0.96 + 0.04 * t;
          opacity = t;
        } else if (local > 0.75) {
          const t = (local - 0.75) / 0.25;
          translateY = -t * 48;
          scale = 1 - 0.02 * t;
          opacity = 1 - t;
        } else {
          translateY = (0.5 - local) * 14;
          scale = 1;
          opacity = 1;
        }

        card.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
      });
    };

    applyParallax();

    const onResize = () => applyParallax();
    window.addEventListener('resize', onResize, { passive: true });

    if (lenis) {
      const onLenisScroll = (instance: Lenis) => {
        applyParallax(instance.scroll);
      };
      const unsubscribe = lenis.on('scroll', onLenisScroll);
      return () => {
        window.removeEventListener('resize', onResize);
        unsubscribe();
      };
    }

    const onNativeScroll = () => applyParallax();
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onNativeScroll);
    };
  }, [lenis, reducedMotion, getScrollBounds]);

  function handleSelectStep(step: EvidenceStepIndex) {
    setActiveStep(step);
    if (typeof window === 'undefined' || !sectionRef.current) return;

    const isDesktop =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(min-width: 1024px)').matches
        : false;
    if (!isDesktop || !lenis || reducedMotion) return;

    const { startY, range } = getScrollBounds();
    const ratio = step === 0 ? 0.165 : step === 1 ? 0.5 : 0.835;
    const targetY = Math.round(startY + range * ratio);
    lenis.scrollTo(targetY, { duration: 0.75 });
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Evidencia lista para decidir"
      style={{ '--progress': '0' } as React.CSSProperties}
      className="relative bg-[#05070B] overflow-x-clip lg:h-[280vh]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden flex items-center py-20 lg:py-0 px-6">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Columna Izquierda fija */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.04] text-[#F8FAFC] text-balance">
              Evidencia
              <br />
              lista para decidir.
            </h2>

            {/* Indicador vertical minimalista de 3 segmentos */}
            <div
              role="tablist"
              aria-label="Pasos de evidencia"
              className="space-y-3"
            >
              {STEP_LABELS.map((item) => {
                const isSelected = activeStep === item.index;
                return (
                  <button
                    key={item.index}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectStep(item.index)}
                    className="flex items-center gap-3.5 py-1 group focus-visible:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className={`w-[2px] h-5 rounded-full transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isSelected
                          ? 'bg-[#2F6FED]'
                          : 'bg-white/15 group-hover:bg-white/35'
                      }`}
                    />
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors duration-200 ${
                        isSelected ? 'text-[#60A5FA]' : 'text-zinc-600'
                      }`}
                    >
                      0{item.index + 1}
                    </span>
                    <span
                      className={`text-sm font-medium transition-colors duration-200 ${
                        isSelected
                          ? 'text-white'
                          : 'text-zinc-500 group-hover:text-zinc-300'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div>
              <button
                type="button"
                onClick={() => onViewSample?.()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2F6FED] hover:bg-[#3B82F6] text-white h-11 px-6 text-sm font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] group"
              >
                <span>Ver informe muestra</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
                  strokeWidth={1.75}
                />
              </button>
            </div>
          </div>

          {/* Escenario Parallax de 3 Capas a la derecha */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[420px] flex items-center justify-center">
            {/* Capa 1: Fondo (0.3x) — resplandor azul rey sutil + número monumental */}
            <div
              ref={bgLayerRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
            >
              <div
                className="w-[420px] h-[320px] rounded-full opacity-55"
                style={{
                  background:
                    'radial-gradient(circle, rgba(47, 111, 237, 0.14) 0%, rgba(5, 7, 11, 0) 70%)',
                }}
              />
              <span className="absolute right-4 sm:right-10 -top-4 font-display text-[130px] sm:text-[170px] font-semibold tracking-[-0.05em] leading-none text-white/[0.035] select-none tabular-nums">
                0{activeStep + 1}
              </span>
            </div>

            {/* Capa 2: Central (1.0x) — 3 tarjetas flotantes independientes */}
            <div className="relative z-10 w-full max-w-[520px] lg:h-[300px]">
              {/* Paso 01 — Lectura */}
              <div
                ref={(el) => {
                  cardRefs.current[0] = el;
                }}
                className="lg:absolute lg:inset-0 mb-4 lg:mb-0 rounded-2xl bg-[#0B101B]/80 backdrop-blur-xl border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between will-change-transform"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400">
                    LECTURA
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.1em] text-[#60A5FA] bg-[#2F6FED]/12 border border-[#2F6FED]/30 rounded-full px-3 py-0.5 tabular-nums">
                    PÁGINA 14
                  </span>
                </div>

                <p className="mt-6 font-display text-xl sm:text-2xl font-medium tracking-[-0.025em] leading-snug text-[#F8FAFC]">
                  “La parte receptora mantendrá{' '}
                  <span className="border-b-2 border-[#2F6FED] pb-0.5 text-white">
                    reserva absoluta durante 36 meses
                  </span>
                  ”
                </p>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-400">
                  <span>Cita verificable</span>
                  <span className="font-mono text-[11px] text-zinc-500">01 / 03</span>
                </div>
              </div>

              {/* Paso 02 — Diagnóstico */}
              <div
                ref={(el) => {
                  cardRefs.current[1] = el;
                }}
                style={
                  reducedMotion
                    ? undefined
                    : { opacity: 0, transform: 'translate3d(0, 56px, 0) scale(0.96)' }
                }
                className="lg:absolute lg:inset-0 mb-4 lg:mb-0 rounded-2xl bg-[#0B101B]/80 backdrop-blur-xl border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between will-change-transform"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400">
                    DIAGNÓSTICO
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                    02 / 03
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="font-display text-5xl sm:text-6xl font-semibold tracking-[-0.04em] text-white">
                      98
                    </span>
                    <span className="font-display text-2xl text-zinc-500">
                      / 100
                    </span>
                  </div>

                  <div className="mt-4 h-[3px] w-full bg-white/[0.07] overflow-hidden rounded-full">
                    <div className="h-full w-[98%] bg-[#2F6FED] rounded-full" />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-white/[0.04] border border-white/[0.08] px-3 py-1 text-xs text-zinc-200">
                    Sin amenazas detectadas
                  </span>
                  <span className="rounded-full bg-[#2F6FED]/12 border border-[#2F6FED]/30 px-3 py-1 text-xs text-[#60A5FA] tabular-nums">
                    1 ajuste sugerido (-2 pts)
                  </span>
                </div>
              </div>

              {/* Paso 03 — Respaldo */}
              <div
                ref={(el) => {
                  cardRefs.current[2] = el;
                }}
                style={
                  reducedMotion
                    ? undefined
                    : { opacity: 0, transform: 'translate3d(0, 56px, 0) scale(0.96)' }
                }
                className="lg:absolute lg:inset-0 rounded-2xl bg-[#0B101B]/80 backdrop-blur-xl border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between will-change-transform"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400">
                    RESPALDO
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                    03 / 03
                  </span>
                </div>

                <div className="flex items-center gap-5 my-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#06080F] border border-white/[0.10] flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 80 80" fill="none" className="w-7 h-7">
                      <path d={OMEGA_VECTOR_PATH} fill="#F8FAFC" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs sm:text-sm text-[#60A5FA] tabular-nums truncate">
                      SHA-256 · 9a4f...e12b
                    </p>
                    <p className="mt-1 font-display text-lg sm:text-xl font-medium text-white">
                      Autenticidad verificada
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-400">
                  <span>Firma digital única</span>
                  <span className="text-zinc-500">Documento intacto</span>
                </div>
              </div>
            </div>

            {/* Capa 3: Primer Plano (velocidad 1.35x) — Satélites flotantes */}
            <div
              ref={fgLayerRef}
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-0 z-20 will-change-transform"
            >
              <div className="absolute top-10 right-4 rounded-full bg-[#0B101B]/90 backdrop-blur-md border border-white/[0.10] px-3.5 py-1.5 font-mono text-[11px] text-zinc-200 shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
                Cero retención
              </div>
              <div className="absolute bottom-10 left-2 rounded-full bg-[#0B101B]/90 backdrop-blur-md border border-white/[0.10] px-3.5 py-1.5 font-mono text-[11px] text-[#60A5FA] shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
                Verificable por terceros
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
