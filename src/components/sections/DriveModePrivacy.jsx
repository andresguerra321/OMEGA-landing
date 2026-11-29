import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { DRIVE_PRIVACY_MODES, PRIVACY_SPECS } from '../../data/catalog';

const PILL_SPRING = { type: 'spring', stiffness: 450, damping: 35 };
const CROSSFADE_EASE = [0.22, 1, 0.36, 1];

/**
 * Bloque 5: Privacidad.
 * Recorte oscuro a sangrado completo con velo #05070B, parallax lento,
 * toggle "En la nube / En tu empresa" con crossfade sin saltos de layout,
 * y 3 datos sin repetir retención.
 */
export function DriveModePrivacy() {
  const sectionRef = useRef(null);
  const [driveMode, setDriveMode] = useState('cloud');
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const activeMode =
    DRIVE_PRIVACY_MODES.find((item) => item.id === driveMode) || DRIVE_PRIVACY_MODES[0];

  return (
    <section
      id="privacidad"
      ref={sectionRef}
      data-drive-mode={driveMode}
      className="relative py-12 sm:py-16 flex items-center overflow-hidden bg-[#05070B] border-t border-white/[0.06]"
    >
      {/* Plano medio: fotografía de servidores locales Omega a sangrado completo con parallax lento */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: photoY }}
        className="pointer-events-none absolute -inset-y-8 inset-x-0"
      >
        <img
          src="/media/privacy-servers.png"
          alt=""
          width={1695}
          height={608}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-right"
        />
      </motion.div>

      {/* Velo #05070B direccional para legibilidad AA a la izquierda y visibilidad del hardware a la derecha */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,7,11,0.88) 0%, rgba(5,7,11,0.72) 48%, rgba(5,7,11,0.28) 100%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-6">
        <div className="max-w-2xl">
          {/* // TODO: verificar contra backend */}
          <h2 className="font-display text-[32px] sm:text-[40px] lg:text-[64px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#F8FAFC]">
            Tus archivos no se guardan.
          </h2>

          {/* Toggle con resorte únicamente en la píldora activa */}
          <div
            role="tablist"
            aria-label="Modo de despliegue y privacidad"
            className="mt-8 inline-flex p-1 rounded-2xl bg-[#0B101B]/90 border border-white/[0.08]"
          >
            {DRIVE_PRIVACY_MODES.map((mode) => {
              const active = driveMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDriveMode(mode.id)}
                  className={`relative min-h-[44px] px-5 py-2 rounded-2xl text-[14px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    active ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="drive-mode-pill"
                      transition={reducedMotion ? { duration: 0 } : PILL_SPRING}
                      className="absolute inset-0 rounded-2xl bg-[#13213D] border border-[#2F6FED]/50"
                    />
                  )}
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bloque de texto con altura reservada para evitar saltos de layout */}
        <div className="mt-6 max-w-xl min-h-[88px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode.id}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2, ease: CROSSFADE_EASE }}
            >
              <h3 className="font-display text-[20px] sm:text-[24px] font-medium tracking-[-0.03em] text-[#F8FAFC]">
                {activeMode.headline}
              </h3>
              <p className="mt-2 text-[17px] text-[#94A3B8] leading-[1.55]">
                {activeMode.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3 datos dentro de un solo contenedor, sin repetir retención */}
        <div className="mt-8 max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/[0.08] pt-6">
          {PRIVACY_SPECS.map((spec) => (
            <div key={spec.label}>
              <p className="font-display text-[20px] sm:text-[24px] font-medium tracking-[-0.03em] text-[#F8FAFC]">
                {spec.value}
              </p>
              <p className="mt-1 text-[14px] text-[#94A3B8]">{spec.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
