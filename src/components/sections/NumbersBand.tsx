import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { CATALOG_NUMBERS, type CatalogMetricItem } from '../../data/capabilitiesData';

interface AnimatedNumberProps {
  item: CatalogMetricItem;
  reducedMotion: boolean;
}

function AnimatedNumber({ item, reducedMotion }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState<number>(
    reducedMotion ? item.value : 0,
  );

  useEffect(() => {
    if (reducedMotion || item.value === 0) {
      setDisplayValue(item.value);
      return;
    }
    if (!isInView) return;

    let rafId = 0;
    const duration = 700;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(item.value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, item.value, reducedMotion]);

  return (
    <span
      ref={ref}
      className="font-display text-5xl sm:text-6xl font-semibold tracking-[-0.04em] text-[#F8FAFC] tabular-nums"
    >
      {displayValue}
      {item.suffix ?? ''}
    </span>
  );
}

/**
 * Fase 3: Banda de números reales del catálogo sin cajas redundantes.
 */
export function NumbersBand() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-label="Cifras reales de OMEGA"
      className="relative bg-[#05070B] border-y border-white/[0.06] py-20 sm:py-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 lg:gap-x-0 lg:divide-x lg:divide-white/[0.07]">
        {CATALOG_NUMBERS.map((item) => (
          <div
            key={item.label}
            className="lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between"
          >
            <AnimatedNumber item={item} reducedMotion={reducedMotion} />
            <div className="mt-4">
              <p className="text-sm font-medium text-[#F8FAFC]">{item.label}</p>
              <p className="mt-1 text-xs sm:text-[13px] text-[#64748B] leading-relaxed">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
