import { useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { LANDING_SECTIONS } from '../../data/catalog';
import { OmegaBrandMark } from '../OmegaBrandMark';

/**
 * Navegación flotante superior.
 * En 390 px oculta "Iniciar sesión" (disponible en footer y modal) y mantiene CTA en una línea.
 */
export function Navbar({ activeSection, onNavigateSection, onLogin, onStartFree }) {
  const [condensed, setCondensed] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (typeof window === 'undefined') return;
    const threshold = Math.max(420, (window.innerHeight || 900) * 0.72);
    const shouldCondense = latest > threshold;
    if (shouldCondense !== condensed) {
      setCondensed(shouldCondense);
    }
  });

  return (
    <header
      data-condensed={condensed ? 'true' : 'false'}
      className={`fixed top-0 inset-x-0 z-40 px-4 sm:px-6 transition-[padding] duration-300 ${
        condensed ? 'pt-3' : 'pt-4'
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className={`relative mx-auto rounded-2xl backdrop-blur-xl border border-white/[0.08] bg-[#05070B]/80 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.75)] flex items-center justify-between gap-3 transition-[max-width,padding] duration-300 ${
          condensed ? 'max-w-4xl min-h-[56px] px-4' : 'max-w-6xl min-h-[60px] px-4 sm:px-6'
        }`}
      >
        <a
          href="#plataforma"
          onClick={(event) => {
            event.preventDefault();
            onNavigateSection('plataforma');
          }}
          className="inline-flex items-center min-h-[44px] rounded-2xl text-left transition-transform duration-150 active:scale-[0.98] shrink-0"
        >
          <OmegaBrandMark />
        </a>

        <div
          role="navigation"
          aria-label="Secciones"
          className="hidden md:flex items-center gap-1"
        >
          {LANDING_SECTIONS.map((section) => {
            const isCurrent = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isCurrent ? 'location' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigateSection(section.id);
                }}
                className={`relative inline-flex items-center min-h-[44px] px-3.5 text-[14px] font-medium transition-colors duration-150 whitespace-nowrap ${
                  isCurrent ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {section.label}
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-2 h-[2px] rounded-full bg-[#2F6FED]"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onLogin}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-3 text-[14px] font-medium text-[#94A3B8] hover:text-[#F8FAFC] whitespace-nowrap transition-colors duration-150 cursor-pointer"
          >
            Iniciar sesión
          </button>

          <button
            type="button"
            onClick={onStartFree}
            className="inline-flex items-center justify-center min-h-[44px] rounded-2xl bg-[#2F6FED] hover:bg-[#3B7BF2] text-[#F8FAFC] text-[14px] font-medium px-4 whitespace-nowrap shadow-[0_0_24px_rgba(47,111,237,0.32),inset_0_1px_0_rgba(255,255,255,0.22)] transition-transform duration-150 active:scale-[0.98] cursor-pointer"
          >
            Crear cuenta gratis
          </button>
        </div>

        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
            className="pointer-events-none absolute bottom-0 inset-x-4 h-[1px] bg-gradient-to-r from-[#2F6FED]/30 via-[#2F6FED] to-white/30"
          />
        )}
      </nav>
    </header>
  );
}
