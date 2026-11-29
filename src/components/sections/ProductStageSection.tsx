import { useCallback, useEffect, useRef, useState } from 'react';
import type Lenis from 'lenis';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_STAGES, type SpaceId } from '../../data/stageData';

export interface ProductStageSectionProps {
  lenis?: Lenis | null;
  onOpenSpaceById: (spaceId: SpaceId) => void;
  onScrollToTarget?: (target: string | HTMLElement | number) => void;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Sección "Espacios (archivo)" guiada por el scroll real y velocidad de Lenis (CERO GSAP):
 * - Contenedor h-[300vh] en desktop con escenario sticky top-0 h-screen.
 * - Variables CSS --local-progress (0..1) y --velocity-offset (±3px) escritas directo al DOM.
 * - Rodillo vertical enmascarado 01/02/03, paralaje dual (0.85x imagen / 1.25x HUD) y barras scaleX.
 */
export function ProductStageSection({
  lenis,
  onOpenSpaceById,
}: ProductStageSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const reducedMotion = Boolean(useReducedMotion());

  const activeStage = PRODUCT_STAGES[activeIndex] ?? PRODUCT_STAGES[0];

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
    if (typeof window === 'undefined' || !sectionRef.current || !stageRef.current) {
      return undefined;
    }

    const syncFromLenis = (scrollPos?: number, velocity = 0) => {
      const stage = stageRef.current;
      if (!stage) return;

      const isDesktop =
        typeof window.matchMedia === 'function'
          ? window.matchMedia('(min-width: 1024px)').matches
          : false;

      if (!isDesktop || reducedMotion) {
        stage.style.setProperty('--local-progress', '1');
        stage.style.setProperty('--velocity-offset', '0px');
        return;
      }

      const { startY, range } = getScrollBounds();
      const y =
        typeof scrollPos === 'number'
          ? scrollPos
          : window.scrollY || window.pageYOffset || 0;
      const progress = Math.max(0, Math.min(1, (y - startY) / range));

      const nextIndex = progress < 1 / 3 ? 0 : progress < 2 / 3 ? 1 : 2;
      const segStart = nextIndex / 3;
      const localProgress = Math.max(0, Math.min(1, (progress - segStart) * 3));
      const clampedVelocity = Math.max(-3, Math.min(3, velocity * 0.14));

      stage.style.setProperty('--local-progress', localProgress.toFixed(4));
      stage.style.setProperty(
        '--velocity-offset',
        `${clampedVelocity.toFixed(2)}px`,
      );

      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    syncFromLenis();

    const onResize = () => syncFromLenis();
    window.addEventListener('resize', onResize, { passive: true });

    if (lenis) {
      const onLenisScroll = (instance: Lenis) => {
        syncFromLenis(instance.scroll, instance.velocity);
      };
      const unsubscribe = lenis.on('scroll', onLenisScroll);
      return () => {
        window.removeEventListener('resize', onResize);
        unsubscribe();
      };
    }

    const onNativeScroll = () => syncFromLenis();
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onNativeScroll);
    };
  }, [lenis, reducedMotion, getScrollBounds]);

  function handleSelectTab(idx: number) {
    setActiveIndex(idx);
    if (typeof window === 'undefined' || !sectionRef.current) return;

    const isDesktop =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(min-width: 1024px)').matches
        : false;
    if (!isDesktop || !lenis || reducedMotion) return;

    const { startY, range } = getScrollBounds();
    const segmentStartRatio = idx === 0 ? 0.02 : idx === 1 ? 0.36 : 0.7;
    const targetY = Math.round(startY + range * segmentStartRatio);
    lenis.scrollTo(targetY, { duration: 1.1 });
  }

  return (
    <section
      id="perfiles"
      ref={sectionRef}
      aria-label="Tres espacios de análisis"
      className="relative bg-[#05070B] overflow-x-clip lg:h-[300vh]"
    >
      <div
        ref={stageRef}
        style={
          {
            '--local-progress': '0',
            '--velocity-offset': '0px',
          } as React.CSSProperties
        }
        className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden flex flex-col justify-between pt-24 pb-10 sm:pb-12 px-6"
      >
        <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between gap-8">
          {/* 1. Cabecera superior con rodillo vertical enmascarado 01 / 03 */}
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-white/[0.08]">
            <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#F8FAFC]">
                Espacios
              </h2>
              <span className="font-display text-2xl sm:text-4xl font-normal tracking-[-0.03em] text-zinc-500">
                (archivo)
              </span>
            </div>

            <div className="flex items-center font-mono text-lg sm:text-2xl text-zinc-400 tabular-nums">
              <div className="relative h-7 sm:h-8 overflow-hidden">
                <div
                  style={{
                    transform: `translate3d(0, ${activeIndex * -100}%, 0)`,
                  }}
                  className={
                    reducedMotion
                      ? ''
                      : 'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform'
                  }
                >
                  {PRODUCT_STAGES.map((stage, idx) => (
                    <span
                      key={stage.id}
                      className="block h-7 sm:h-8 leading-7 sm:leading-8 text-[#F8FAFC]"
                    >
                      0{idx + 1}
                    </span>
                  ))}
                </div>
              </div>
              <span className="ml-2 text-zinc-500">/ 03</span>
            </div>
          </div>

          {/* 2 & 3. Escenario central en 2 columnas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch my-auto">
            {/* Columna izquierda: Editorial + Métricas */}
            <motion.div
              key={activeStage.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="lg:col-span-5 flex flex-col justify-between gap-8 py-1"
            >
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F8FAFC]">
                  {activeStage.title}
                </h3>
                <p className="mt-3.5 text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed max-w-md line-clamp-2">
                  {activeStage.description}
                </p>
              </div>

              <div>
                <div className="pt-5 border-t border-white/[0.08] grid grid-cols-3 gap-5">
                  {activeStage.metrics.map((metric) => (
                    <div key={metric.label} className="tabular-nums">
                      <p className="font-display text-base sm:text-lg font-semibold text-[#F8FAFC] whitespace-nowrap">
                        {metric.value}
                      </p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenSpaceById(activeStage.id)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#F8FAFC] hover:text-[#60A5FA] transition-colors group"
                >
                  <span>{activeStage.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#2F6FED] transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
                    strokeWidth={1.75}
                  />
                </button>
              </div>
            </motion.div>

            {/* Columna derecha: Paralaje dual (0.85x imagen base / 1.25x HUD flotante + velocidad) */}
            <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#090D17] border border-white/[0.08] min-h-[320px] sm:min-h-[380px]">
              <img
                src={activeStage.image}
                alt={activeStage.imageAlt}
                loading="lazy"
                decoding="async"
                style={{
                  transform: reducedMotion
                    ? undefined
                    : 'translate3d(0, calc((var(--local-progress, 0) - 0.5) * -18px * 0.85), 0) scale(calc(1.04 - var(--local-progress, 0) * 0.04))',
                }}
                className="absolute inset-0 w-full h-[112%] -top-[6%] object-cover opacity-85 select-none pointer-events-none will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B]/80 via-transparent to-[#05070B]/20"
              />

              {/* Capa flotante HUD (1.25x + --velocity-offset) */}
              <div
                style={{
                  transform: reducedMotion
                    ? undefined
                    : 'translate3d(0, calc((var(--local-progress, 0) - 0.5) * -28px * 1.25 + var(--velocity-offset, 0px)), 0)',
                }}
                className="absolute bottom-5 left-5 z-10 w-[calc(100%-2.5rem)] max-w-[320px] rounded-xl bg-[#060912]/75 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_48px_rgba(0,0,0,0.65)] p-4 will-change-transform"
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08] font-mono text-[11px] text-[#94A3B8]">
                  <span className="truncate">{activeStage.screenHeader}</span>
                  <span className="text-[#60A5FA] shrink-0">{activeStage.screenBadge}</span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      {activeStage.screenPrimaryLabel}
                    </p>
                    <p className="mt-0.5 font-display text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[#F8FAFC] tabular-nums whitespace-nowrap">
                      {activeStage.screenPrimaryValue}
                    </p>
                  </div>
                  <div className="border-l border-white/[0.08] pl-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      {activeStage.screenSecondaryLabel}
                    </p>
                    <p className="mt-0.5 font-display text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[#F8FAFC] tabular-nums whitespace-nowrap">
                      {activeStage.screenSecondaryValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Selector inferior de 3 pestañas con barra de progreso continua en borde superior */}
          <div
            role="tablist"
            aria-label="Selector de espacios"
            className="grid grid-cols-1 sm:grid-cols-3 border border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]"
          >
            {PRODUCT_STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              const progressScale = isCompleted
                ? '1'
                : isSelected
                  ? 'var(--local-progress, 0)'
                  : '0';

              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${stage.indexCode} ${stage.title}`}
                  onClick={() => handleSelectTab(idx)}
                  className={`relative p-5 text-left flex flex-col justify-between min-h-[96px] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99] ${
                    isSelected
                      ? 'bg-[#101B33]/85 text-[#F8FAFC]'
                      : 'bg-[#05070B] text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.02]'
                  }`}
                >
                  {/* Barra de progreso continua en borde superior */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-white/[0.06] overflow-hidden"
                  >
                    <span
                      style={{
                        transform: `scaleX(${progressScale})`,
                        transformOrigin: 'left center',
                      }}
                      className="block w-full h-full bg-[#2F6FED] will-change-transform"
                    />
                  </span>

                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-[#60A5FA]' : 'text-zinc-500'
                    }`}
                  >
                    ({stage.indexCode})
                  </span>
                  <span className="font-display text-sm sm:text-base font-medium tracking-[-0.02em] mt-3">
                    {stage.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
