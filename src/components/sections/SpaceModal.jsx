import { useCallback, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { OmegaSculptedOrb } from '../OmegaSculptedOrb';

/**
 * Modal arquitectónico compartido con Orbe realista Ω (cero GSAP).
 */
export function SpaceModal({ space, onClose, onSelectPlanForSpace }) {
  const reducedMotion = useReducedMotion();

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!space || typeof window === 'undefined') return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [space, handleClose]);

  if (!space) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="space-modal-title"
      data-lenis-prevent
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-2xl rounded-3xl overflow-hidden bg-[#05070B] border border-white/[0.09] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.75)] my-auto"
      >
        {/* Iluminación radial sutil superior en azul rey */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[420px] h-[200px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(47, 111, 237, 0.16) 0%, rgba(6, 8, 15, 0) 72%)',
          }}
        />

        {/* Botón de cierre alineado a la retícula derecha */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Cerrar detalle"
          className="absolute top-6 right-6 z-20 w-11 h-11 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 flex items-center justify-center text-[#F8FAFC] active:scale-[0.98] transition-colors duration-150 cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.75} />
        </button>

        {/* Cabecera arquitectónica con fotografía sutil de estudio del espacio y Orbe Ω realista */}
        <div className="relative overflow-hidden bg-[#080C17] border-b border-white/[0.07] px-8 pt-7 pb-6">
          <img
            src={space.image}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06080F] via-[#06080F]/85 to-[#06080F]/55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#60A5FA]/45 to-transparent"
          />

          <div className="relative z-10 flex items-center gap-4 pr-14">
            <div data-modal-orb={space.id} className="shrink-0">
              <OmegaSculptedOrb
                sizeClass="w-12 h-12"
                glyphSizeClass="h-5 w-5"
                compact
                decorative
              />
            </div>

            <div>
              <p className="text-[14px] font-medium text-[#94A3B8]">
                {space.label}
              </p>
              <h3
                id="space-modal-title"
                className="mt-1 font-display text-[24px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#F8FAFC]"
              >
                {space.title}
              </h3>
            </div>
          </div>
        </div>

        <div className="relative z-10 px-6 sm:px-8 pt-6 pb-8 space-y-6">
          <div>
            <p className="text-[14px] font-medium text-[#F8FAFC]">Qué protege</p>
            <p className="mt-1 text-[14px] text-[#94A3B8]">{space.modal.targetsLine}</p>
            <p className="mt-2 text-[15px] font-normal text-[#94A3B8] leading-relaxed">
              {space.modal.whatProtects}
            </p>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <p className="text-[14px] font-medium text-[#F8FAFC]">
              Qué hace en la práctica
            </p>
            <div className="mt-3.5 space-y-3.5">
              {space.modal.practices.map((item) => (
                <div key={item.title} data-modal-step>
                  <h4 className="text-[15px] font-medium text-[#F8FAFC]">{item.title}</h4>
                  <p className="mt-0.5 text-[14px] font-normal text-[#94A3B8] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <p className="text-[14px] font-medium text-[#F8FAFC]">
              Entregable verificado
            </p>
            <p className="mt-2 border-l-2 border-[#2F6FED]/60 pl-3.5 text-[15px] font-normal text-[#94A3B8] leading-relaxed">
              {space.modal.deliverable}
            </p>
          </div>

          <div className="border-t border-white/[0.08] pt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectPlanForSpace(space.id)}
              className="inline-flex items-center justify-center rounded-2xl bg-[#2F6FED] hover:bg-[#3B7BF2] text-[#FFFFFF] shadow-[0_0_24px_rgba(47,111,237,0.35),inset_0_1px_0_rgba(255,255,255,0.22)] min-h-[44px] px-5 text-[15px] font-medium active:scale-[0.98] transition-transform duration-150 cursor-pointer"
            >
              Ver plan para este espacio
            </button>

            <span className="text-[14px] text-[#94A3B8]">{space.modal.trustNote}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
