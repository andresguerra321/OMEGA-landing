import { ANALYZE_TARGETS } from '../../data/stageData';

/**
 * Banda de capacidades reales de análisis (marquee lento con pausa en hover).
 * Sin logos inventados ni etiquetas de "Trusted by".
 */
export function AnalyzeMarquee() {
  const repeatedTargets = [...ANALYZE_TARGETS, ...ANALYZE_TARGETS];

  return (
    <section
      aria-label="Qué analiza OMEGA"
      className="relative bg-[#05070B] border-y border-white/[0.06] py-5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
        <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.22em] text-[#64748B]">
          Qué analiza
        </span>

        <div className="omega-marquee-shell omega-marquee-mask relative flex-1 min-w-0 overflow-hidden">
          <ul className="omega-marquee-track flex w-max items-center gap-8 list-none m-0 p-0">
            {repeatedTargets.map((item, idx) => (
              <li
                key={`${item}-${idx}`}
                aria-hidden={idx >= ANALYZE_TARGETS.length ? 'true' : undefined}
                className="flex items-center gap-8 shrink-0"
              >
                <span className="text-sm sm:text-[15px] font-medium tracking-[-0.01em] text-[#CBD5E1] whitespace-nowrap">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="w-1 h-1 rounded-full bg-[#2F6FED]/70 shrink-0"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
