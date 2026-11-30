import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { HERO_CONTENT, WHATSAPP_MESSAGES, whatsappLink } from '../../data/catalog';

const OmegaThreeOrb = lazy(() =>
  import('../OmegaThreeOrb').then((m) => ({ default: m.OmegaThreeOrb })),
);

/**
 * Estados reales en lenguaje natural alineados con PRODUCT.md y docs/perfiles.md.
 * Cero cifras inventadas y cero jerga técnica.
 */
const HERO_SPACES = {
  general: {
    label: 'General',
    sourceTitle: 'Equipo y celular por cable',
    sourceDetail: 'Windows, macOS, Android e iPhone',
    evidenceTitle: 'Revisión en solo lectura',
    evidenceDetail: 'Inspecciona procesos, defensas y enlaces sospechosos sin alterar tus archivos.',
    verdictTitle: 'Sin señales detectadas',
    verdictDetail: 'Informe PDF con sello digital',
  },
  desarrollo: {
    label: 'Desarrollo',
    sourceTitle: 'Repositorio y librerías',
    sourceDetail: 'Código propio y terceros hasta 25 MiB',
    evidenceTitle: 'Sin señales detectadas',
    evidenceDetail: 'Con las reglas actuales, audita código y dependencias con puntaje explicable antes de publicar.',
    verdictTitle: 'Listo para entregar',
    verdictDetail: 'Políticas claras y sello digital',
  },
  legal: {
    label: 'Legal',
    sourceTitle: 'Expediente reservado',
    sourceDetail: 'Contratos y anexos hasta 1.000 páginas',
    evidenceTitle: 'Cita exacta por página',
    evidenceDetail: 'Respalda cada respuesta en el documento y se abstiene si el dato no consta.',
    verdictTitle: 'Aislado por caso',
    verdictDetail: 'Dossier PDF con sello digital',
  },
};

const SPACE_KEYS = ['general', 'desarrollo', 'legal'];

/**
 * Bloque 1: Hero estilo presentación Apple en 3 actos.
 * 1) Declaración pura sobre negro sin interferencias detrás del H1.
 * 2) Cabina Omega iluminada cenitalmente con conexión uniforme Fuente -> Evidencia -> Respaldo.
 * 3) Perspectiva que se endereza (6deg -> 0deg) con el scroll de Lenis.
 */
export function HeroKeynote({ lenis, onViewSample }) {
  const heroRef = useRef(null);
  const [activeSpace, setActiveSpace] = useState('desarrollo');
  const [mountOrb, setMountOrb] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());
  const current = HERO_SPACES[activeSpace];

  useEffect(() => {
    setMountOrb(true);
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || reducedMotion) return undefined;

    const updateProgress = (scroll) => {
      const progress = Math.min(Math.max(scroll / 480, 0), 1);
      el.style.setProperty('--p', progress.toFixed(4));
    };

    if (lenis) {
      const handleScroll = ({ scroll }) => updateProgress(scroll);
      lenis.on('scroll', handleScroll);
      return () => lenis.off('scroll', handleScroll);
    }

    const onNativeScroll = () => updateProgress(window.scrollY || 0);
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    return () => window.removeEventListener('scroll', onNativeScroll);
  }, [lenis, reducedMotion]);

  return (
    <section
      id="plataforma"
      ref={heroRef}
      style={{ '--p': 0 }}
      className="relative overflow-hidden bg-[#05070B] text-[#F8FAFC] pt-32 sm:pt-40 pb-8 px-6"
    >
      {/* Orbe Three.js sólido alineado con el titular en plano de fondo (z-0) */}
      {mountOrb && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-16 sm:top-14 -translate-x-1/2 z-0 w-[300px] h-[300px] sm:w-[380px] sm:h-[380px]"
        >
          <Suspense fallback={null}>
            <OmegaThreeOrb className="w-full h-full" />
          </Suspense>
        </div>
      )}

      {/* Acto 1: Declaración pura sobre negro absoluto */}
      <div
        className="relative z-10 mx-auto max-w-6xl text-center"
        style={
          reducedMotion
            ? undefined
            : {
                transform: 'translate3d(0, calc(var(--p) * -20px), 0)',
                opacity: 'calc(1 - var(--p) * 0.45)',
              }
        }
      >
        <h1 className="mx-auto max-w-4xl font-display text-[40px] sm:text-[64px] lg:text-[84px] font-semibold tracking-[-0.04em] leading-[1.02] bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#F8FAFC]/80 bg-clip-text text-transparent">
          {HERO_CONTENT.headline}
        </h1>

        <div className="relative mx-auto mt-5 max-w-[54ch]">
          {/* Velo radial oscuro detrás del subtítulo para nitidez sobre el resplandor del orbe */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-5 -z-10 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(5,7,11,0.88) 0%, rgba(5,7,11,0.6) 55%, rgba(5,7,11,0) 100%)',
            }}
          />
          <p className="text-[17px] sm:text-[18px] text-[#E2E8F0] leading-[1.6]">
            {HERO_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hablar por WhatsApp, se abre en una pestaña nueva"
            className="inline-flex items-center justify-center min-h-[44px] rounded-2xl bg-[#2F6FED] hover:bg-[#3B7BF2] px-6 text-[15px] font-medium text-[#FFFFFF] shadow-[0_0_28px_rgba(47,111,237,0.38),inset_0_1px_0_rgba(255,255,255,0.22)] transition-transform duration-150 active:scale-[0.98]"
          >
            {HERO_CONTENT.ctaPrimary}
          </a>

          <a
            href="#informe"
            onClick={(event) => {
              event.preventDefault();
              onViewSample();
            }}
            className="inline-flex items-center justify-center min-h-[44px] rounded-2xl px-5 text-[15px] font-medium text-[#F8FAFC] hover:text-[#94A3B8] transition-colors duration-150"
          >
            {HERO_CONTENT.ctaSecondary}
          </a>
        </div>
      </div>

      {/* Acto 2 & 3: Escenario de producto con orbe Three.js detrás y perspectiva ligada a Lenis */}
      <div className="relative z-20 mx-auto mt-12 sm:mt-14 max-w-5xl">
        {/* Luz cenital cobalto naciendo detrás del borde superior del producto */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -top-16 -translate-x-1/2 h-56 w-[86%] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(47,111,237,0.26) 0%, rgba(47,111,237,0.08) 48%, rgba(5,7,11,0) 76%)',
          }}
        />

        <div
          style={{
            maskImage: 'linear-gradient(to bottom, #000 78%, rgba(0,0,0,0.5) 94%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, #000 78%, rgba(0,0,0,0.5) 94%, transparent 100%)',
            transformOrigin: 'center top',
            ...(reducedMotion
              ? {}
              : {
                  transform:
                    'perspective(1200px) rotateX(calc(6deg - var(--p) * 6deg)) scale(calc(0.97 + var(--p) * 0.03))',
                }),
          }}
        >
          {/* Línea cenital de 1 px sobre el borde superior */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#2F6FED]/80 to-transparent"
          />

          <div className="omega-glass rounded-3xl overflow-hidden">
            {/* Cabecera de cabina con selector segmentado */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] px-6 sm:px-8 py-4">
              <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#94A3B8]">
                <span className="font-display text-[15px] font-semibold text-[#FFFFFF]">Ω</span>
                <span>Cabina Omega</span>
              </div>

              <div
                role="tablist"
                aria-label="Vista previa por espacio"
                className="flex items-center gap-1 rounded-2xl bg-[#05070B]/65 p-1 border border-white/[0.08]"
              >
                {SPACE_KEYS.map((key) => {
                  const isActive = activeSpace === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSpace(key)}
                      className={`min-h-[44px] sm:min-h-[36px] rounded-xl px-3.5 py-1.5 text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#2F6FED]/20 text-[#FFFFFF] ring-1 ring-[#2F6FED]/45'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      {HERO_SPACES[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Conexión uniforme en 3 etapas: Fuente -> Evidencia -> Respaldo */}
            <div
              key={activeSpace}
              className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08] text-left motion-safe:animate-[fadeIn_180ms_cubic-bezier(0.22,1,0.36,1)]"
            >
              <div className="p-6 sm:p-7">
                <p className="text-[14px] text-[#94A3B8]">Fuente</p>
                <h3 className="mt-2 font-display text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-[#F8FAFC]">
                  {current.sourceTitle}
                </h3>
                <p className="mt-2 text-[15px] text-[#94A3B8] leading-[1.55]">
                  {current.sourceDetail}
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-[14px] text-[#94A3B8]">Evidencia</p>
                <h3 className="mt-2 font-display text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-[#F8FAFC]">
                  {current.evidenceTitle}
                </h3>
                <p className="mt-2 text-[15px] text-[#94A3B8] leading-[1.55]">
                  {current.evidenceDetail}
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-[14px] text-[#94A3B8]">Respaldo</p>
                <h3 className="mt-2 font-display text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-[#2F6FED]">
                  {current.verdictTitle}
                </h3>
                <p className="mt-2 text-[15px] text-[#94A3B8] leading-[1.55]">
                  {current.verdictDetail}
                </p>
              </div>
            </div>

            <div className="h-5" />
          </div>
        </div>
      </div>
    </section>
  );
}
