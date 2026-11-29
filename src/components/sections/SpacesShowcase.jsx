import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_SPACES } from '../../data/catalog';

const TAB_SPRING = { type: 'spring', stiffness: 420, damping: 36 };
const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Bloque 3: Espacios.
 * UN marco con 3 pestañas (General, Desarrollo, Legal), tablist accesible con flechas,
 * subrayado deslizante (layoutId), foto a marco completo con crossfade 300 ms y zoom 1.00 -> 1.04.
 */
export function SpacesShowcase({ onOpenSpace }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const reducedMotion = useReducedMotion();

  const activeSpace = EDITORIAL_SPACES[activeIndex] ?? EDITORIAL_SPACES[0];

  function handleTabKeyDown(event, index) {
    const count = EDITORIAL_SPACES.length;
    let nextIndex = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section
      id="espacios"
      aria-label="Espacios de análisis"
      className="relative bg-[#05070B] py-12 sm:py-16 px-6 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-[32px] sm:text-[40px] lg:text-[64px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#F8FAFC] mb-6">
          Un espacio para cada riesgo.
        </h2>

        {/* Marco único de ancho completo */}
        <div className="rounded-3xl overflow-hidden border border-white/[0.08] bg-[#0B101B] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.75)]">
          {/* Barra de pestañas accesible con subrayado deslizante */}
          <div
            role="tablist"
            aria-label="Espacios de Omega"
            className="flex items-center gap-2 sm:gap-6 px-6 sm:px-8 border-b border-white/[0.08] overflow-x-auto"
          >
            {EDITORIAL_SPACES.map((space, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={space.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`space-tab-${space.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`space-panel-${space.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`relative min-h-[52px] px-2 py-3 font-display text-[15px] sm:text-[18px] font-medium tracking-[-0.02em] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isSelected ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {space.label}
                  {isSelected && (
                    <motion.span
                      layoutId="spaces-tab-underline"
                      transition={reducedMotion ? { duration: 0 } : TAB_SPRING}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#2F6FED]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Panel de espacio con foto de fondo a marco completo */}
          <div
            id={`space-panel-${activeSpace.id}`}
            role="tabpanel"
            aria-labelledby={`space-tab-${activeSpace.id}`}
            className="relative min-h-[320px] sm:min-h-[360px] flex flex-col justify-end overflow-hidden"
          >
            <AnimatePresence mode="sync">
              <motion.div
                key={activeSpace.id}
                aria-hidden="true"
                initial={
                  reducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 1 }
                }
                animate={
                  reducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1.04 }
                }
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : {
                        opacity: { duration: 0.3, ease: EASE_OUT },
                        scale: { duration: 6, ease: 'linear' },
                      }
                }
                className="pointer-events-none absolute inset-0"
              >
                <img
                  src={activeSpace.image}
                  alt={activeSpace.imageAlt}
                  width={activeSpace.imageWidth}
                  height={activeSpace.imageHeight}
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>

            {/* Viñeta direccional para asegurar contraste AA sobre la fotografía */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(5,7,11,0.18) 0%, rgba(5,7,11,0.72) 55%, rgba(5,7,11,0.95) 100%)',
              }}
            />

            <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col gap-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-xl">
                  <h3 className="font-display text-[24px] sm:text-[40px] font-semibold tracking-[-0.04em] leading-[1.08] text-[#F8FAFC]">
                    {activeSpace.title}
                  </h3>
                  <p className="mt-3 text-[17px] text-[#94A3B8] leading-[1.55] max-w-[54ch]">
                    {activeSpace.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenSpace(activeSpace)}
                  className="inline-flex items-center justify-center self-start lg:self-end min-h-[44px] px-5 rounded-2xl bg-[#0B101B]/90 hover:bg-[#13213D] border border-white/[0.16] text-[#F8FAFC] text-[15px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer"
                >
                  Ver qué incluye
                </button>
              </div>

              {/* Máx. 3 datos por pestaña dentro del mismo contenedor */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/[0.12]">
                {activeSpace.facts.slice(0, 3).map((fact) => (
                  <div key={fact.label}>
                    <p className="text-[14px] text-[#94A3B8]">{fact.label}</p>
                    <p className="mt-1 font-display text-[18px] font-medium tracking-[-0.02em] text-[#F8FAFC]">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
