import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { HERO_CONTENT, WHATSAPP_MESSAGES, whatsappLink } from '../../data/catalog';

const TABS = {
  general: {
    label: 'General',
    status: 'Sin amenazas detectadas',
    metricLabel: 'Método',
    metricValue: 'Solo lectura por cable',
    evidenceTitle: 'Equipo y celular sin amenazas',
    evidenceDetail:
      'Inspección física completada en PC, Mac, Android y iPhone sin copiar ni alterar archivos locales.',
    seal: 'Sello digital verificado',
  },
  desarrollo: {
    label: 'Desarrollo',
    status: 'Puntaje explicable',
    metricLabel: 'Integridad',
    metricValue: '98 / 100',
    evidenceTitle: 'Código y dependencias: 98 / 100',
    evidenceDetail:
      'Repositorio y 42 librerías externas auditadas (18.4 MiB / 25 MiB). 0 vulnerabilidades críticas antes de publicar.',
    seal: 'Sello digital verificado',
  },
  legal: {
    label: 'Legal',
    status: 'Evidencia trazable',
    metricLabel: 'Referencia exacta',
    metricValue: 'Página 14, cláusula 8.2',
    evidenceTitle: 'Contrato citado en página 14',
    evidenceDetail:
      'Hallazgo vinculado con cita literal verificable y cadena de custodia intacta dentro de tu propia red.',
    seal: 'Sello digital verificado',
  },
};

const TAB_KEYS = ['general', 'desarrollo', 'legal'];

/**
 * Bloque 1: Hero centrado con marca Ω monumental en profundidad y ventana interactiva ligada a Lenis.
 */
export function HeroKeynote({ lenis, onViewSample }) {
  const heroRef = useRef(null);
  const [activeTab, setActiveTab] = useState('desarrollo');
  const reducedMotion = Boolean(useReducedMotion());
  const current = TABS[activeTab];

  useEffect(() => {
    const el = heroRef.current;
    if (!el || reducedMotion) return undefined;

    const updateProgress = (scroll) => {
      const progress = Math.min(Math.max(scroll / 500, 0), 1);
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
      className="relative overflow-hidden bg-[#05070B] text-[#F8FAFC] pt-28 sm:pt-32 pb-8 px-6"
    >
      {/* 1. Marca Ω monumental (parallax + escala con Lenis) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 select-none"
        style={
          reducedMotion
            ? { transform: 'translate3d(-50%, 0, 0)' }
            : {
                transform:
                  'translate3d(-50%, calc(var(--p) * 90px), 0) scale(calc(1 + var(--p) * 0.12))',
                opacity: 'calc(1 - var(--p) * 0.85)',
              }
        }
      >
        <div
          className="absolute inset-0 -z-10 rounded-full blur-[90px]"
          style={{
            background:
              'radial-gradient(circle, rgba(47,111,237,0.28) 0%, rgba(47,111,237,0.06) 50%, transparent 75%)',
          }}
        />

        <svg
          width="540"
          height="540"
          viewBox="0 0 200 200"
          fill="none"
          className="w-[340px] sm:w-[520px] h-auto"
          style={{
            maskImage: 'linear-gradient(to bottom, #000 25%, transparent 92%)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 25%, transparent 92%)',
          }}
        >
          <defs>
            <linearGradient id="omegaHeroStroke" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8AB4FF" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#2F6FED" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#05070B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text
            x="50%"
            y="68%"
            textAnchor="middle"
            fontSize="165"
            fontWeight="300"
            fill="rgba(47, 111, 237, 0.04)"
            stroke="url(#omegaHeroStroke)"
            strokeWidth="1.2"
            fontFamily="Inter, system-ui, sans-serif"
          >
            Ω
          </text>
        </svg>
      </div>

      {/* 2. Titular, subtítulo y CTAs */}
      <div
        className="relative z-10 mx-auto max-w-6xl text-center"
        style={
          reducedMotion
            ? undefined
            : {
                transform: 'translate3d(0, calc(var(--p) * -28px), 0)',
                opacity: 'calc(1 - var(--p) * 0.6)',
              }
        }
      >
        <h1 className="mx-auto max-w-4xl font-display text-[40px] sm:text-[64px] lg:text-[84px] font-semibold tracking-[-0.04em] leading-[1.02] bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#F8FAFC]/75 bg-clip-text text-transparent">
          {HERO_CONTENT.headline}
        </h1>

        <p className="mx-auto mt-5 max-w-[54ch] text-[17px] sm:text-[18px] text-[#94A3B8] leading-[1.6]">
          {HERO_CONTENT.subtitle}
        </p>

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

      {/* 3. Tarjeta del informe: se endereza de 6deg a 0deg con el scroll de Lenis */}
      <div
        className="relative z-20 mx-auto mt-12 max-w-4xl"
        style={{
          maskImage: 'linear-gradient(to bottom, #000 72%, rgba(0,0,0,0.45) 92%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, #000 72%, rgba(0,0,0,0.45) 92%, transparent 100%)',
          transformOrigin: 'center top',
          ...(reducedMotion
            ? {}
            : {
                transform:
                  'perspective(1200px) rotateX(calc(6deg - var(--p) * 6deg)) scale(calc(0.97 + var(--p) * 0.03))',
              }),
        }}
      >
        {/* Línea cenital de 1 px iluminada en el borde superior */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#2F6FED]/75 to-transparent"
        />

        <div className="omega-glass rounded-3xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
            <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#94A3B8]">
              <span className="font-display text-[15px] font-semibold text-[#FFFFFF]">Ω</span>
              <span>Informe verificable</span>
            </div>

            <div
              role="tablist"
              aria-label="Vista previa por espacio"
              className="flex items-center gap-1 rounded-2xl bg-[#05070B]/60 p-1 border border-white/[0.08]"
            >
              {TAB_KEYS.map((tabId) => {
                const isActive = activeTab === tabId;
                return (
                  <button
                    key={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tabId)}
                    className={`min-h-[44px] sm:min-h-[36px] rounded-xl px-3.5 py-1.5 text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#2F6FED]/20 text-[#FFFFFF] ring-1 ring-[#2F6FED]/45'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {TABS[tabId].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeTab}
            className="grid gap-6 p-6 sm:p-8 sm:grid-cols-3 text-left motion-safe:animate-[fadeIn_180ms_cubic-bezier(0.22,1,0.36,1)]"
          >
            <div className="sm:col-span-2 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#2F6FED]/30 bg-[#2F6FED]/12 px-3 py-1 text-[14px] text-[#93C5FD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2F6FED]" aria-hidden="true" />
                {current.status}
              </div>

              <h3 className="font-display text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#F8FAFC] tabular-nums">
                {current.evidenceTitle}
              </h3>

              <p className="text-[15px] sm:text-[16px] text-[#94A3B8] leading-[1.6]">
                {current.evidenceDetail}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#05070B]/50 p-4">
              <div>
                <p className="text-[14px] text-[#94A3B8]">{current.metricLabel}</p>
                <p className="mt-1 font-display text-[18px] font-medium text-[#F8FAFC] tabular-nums">
                  {current.metricValue}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-3 text-[14px] text-[#94A3B8]">
                {current.seal}
              </div>
            </div>
          </div>

          <div className="h-6" />
        </div>
      </div>
    </section>
  );
}
